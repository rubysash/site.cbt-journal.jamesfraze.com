// The entry file format, shared with the Python program. See docs/ref-spec.md.
(function () {
  'use strict';

  const FIELDS = ['word', 'date', 'summary', 'perception', 'signs', 'body', 'reality', 'friend', 'opportunity'];
  const TAG_BYTES = 16;
  // How much work each guess at a key costs. 2^17 is OWASP's minimum for scrypt.
  // Files from before version 5.3 and from Python do not say, and used 2^14.
  const COST = 2 ** 17;
  const OLD_COST = 2 ** 14;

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

  async function deriveKey(password, salt, cost, usage) {
    // Let the page show its message, then hold it for a second or a few. The
    // library's own non-blocking call takes several times longer.
    await new Promise((resolve) => setTimeout(resolve, 30));
    const raw = globalThis.scrypt.syncScrypt(
      new TextEncoder().encode(password), salt, cost, 8, 1, 32);
    return crypto.subtle.importKey('raw', raw, 'AES-GCM', false, [usage]);
  }

  // Returns the text of the JSON file to save.
  async function encryptEntry(entry, password) {
    const plain = {};
    for (const name of FIELDS) plain[name] = entry[name];
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const nonce = crypto.getRandomValues(new Uint8Array(16));
    const key = await deriveKey(password, salt, COST, 'encrypt');
    const sealed = new Uint8Array(await crypto.subtle.encrypt(
      { name: 'AES-GCM', iv: nonce, tagLength: TAG_BYTES * 8 },
      key, new TextEncoder().encode(JSON.stringify(plain))));
    const split = sealed.length - TAG_BYTES;
    return JSON.stringify({
      scrypt_n: COST,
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
      // Only these two, so a bad file cannot make the browser hang.
      parts.cost = file.scrypt_n ?? OLD_COST;
      if (![COST, OLD_COST].includes(parts.cost)) throw new Error('scrypt_n');
      return parts;
    } catch {
      throw new JournalError('format', 'This is not a journal entry file.');
    }
  }

  async function decryptEntry(text, password) {
    const { cipher_text: cipher, salt, nonce, tag, cost } = parseFile(text);
    const key = await deriveKey(password, salt, cost, 'decrypt');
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
