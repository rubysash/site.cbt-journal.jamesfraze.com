// The entry file format, shared with the Python program. See docs/ref-spec.md.
(function () {
  'use strict';

  const FIELDS = ['word', 'date', 'summary', 'perception', 'signs', 'body', 'reality', 'friend', 'opportunity'];
  const TAG_BYTES = 16;

  // code: 'format' (not a journal file) or 'key' (wrong key, or a damaged file).
  class JournalError extends Error {
    constructor(code, message) {
      super(message);
      this.code = code;
    }
  }

  function toBase64(bytes) {
    let text = '';
    for (const b of bytes) text += String.fromCharCode(b);
    return btoa(text);
  }

  function fromBase64(text) {
    return Uint8Array.from(atob(text), (c) => c.charCodeAt(0));
  }

  async function deriveKey(password, salt, usage) {
    // Let the page show its message, then hold it for under a second or so. The
    // library's own non-blocking call takes several times longer.
    await new Promise((resolve) => setTimeout(resolve, 30));
    const raw = globalThis.scrypt.syncScrypt(
      new TextEncoder().encode(password), salt, 16384, 8, 1, 32);
    return crypto.subtle.importKey('raw', raw, 'AES-GCM', false, [usage]);
  }

  // Returns the text of the JSON file to save.
  async function encryptEntry(entry, password) {
    const plain = {};
    for (const name of FIELDS) plain[name] = entry[name];
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const nonce = crypto.getRandomValues(new Uint8Array(16));
    const key = await deriveKey(password, salt, 'encrypt');
    const sealed = new Uint8Array(await crypto.subtle.encrypt(
      { name: 'AES-GCM', iv: nonce, tagLength: TAG_BYTES * 8 },
      key, new TextEncoder().encode(JSON.stringify(plain))));
    const split = sealed.length - TAG_BYTES;
    return JSON.stringify({
      cipher_text: toBase64(sealed.subarray(0, split)),
      salt: toBase64(salt),
      nonce: toBase64(nonce),
      tag: toBase64(sealed.subarray(split)),
    }, null, 2);
  }

  function parseFile(text) {
    try {
      const file = JSON.parse(text);
      const parts = {};
      for (const name of ['cipher_text', 'salt', 'nonce', 'tag']) {
        if (typeof file[name] !== 'string' || !file[name]) throw new Error(name);
        parts[name] = fromBase64(file[name]);
      }
      if (parts.tag.length !== TAG_BYTES) throw new Error('tag');
      return parts;
    } catch {
      throw new JournalError('format', 'This is not a journal entry file.');
    }
  }

  async function decryptEntry(text, password) {
    const { cipher_text: cipher, salt, nonce, tag } = parseFile(text);
    const key = await deriveKey(password, salt, 'decrypt');
    const sealed = new Uint8Array(cipher.length + TAG_BYTES);
    sealed.set(cipher);
    sealed.set(tag, cipher.length);
    let plain;
    try {
      plain = await crypto.subtle.decrypt(
        { name: 'AES-GCM', iv: nonce, tagLength: TAG_BYTES * 8 }, key, sealed);
    } catch {
      throw new JournalError('key', 'That key did not open this file.');
    }
    const data = JSON.parse(new TextDecoder().decode(plain));
    const entry = {};
    // Python's text boxes add one line break at the end of every save.
    for (const name of FIELDS) entry[name] = String(data[name] ?? '').replace(/\n$/, '');
    return entry;
  }

  globalThis.JournalCrypto = { encryptEntry, decryptEntry, JournalError };
})();
