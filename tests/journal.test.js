// Run: node --test "tests/*.test.js"
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { scryptSync, createDecipheriv } = require('node:crypto');

const ROOT = path.join(__dirname, '..');
globalThis.scrypt = require('../js/scrypt.js');
require('../js/crypto.js');
require('../js/quotes.js');
const { encryptEntry, decryptEntry } = globalThis.JournalCrypto;

// Written by journal.py's own encrypt(). A throwaway key, not a secret.
const KEY = 'test key: p\u00e4ssw\u00f6rd';
const FIXTURE = fs.readFileSync(path.join(__dirname, 'fixtures', 'python-v3.json'), 'utf8');
const ENTRY = {
  word: 'Word', date: '2026-12-23_040506PM', summary: 'Sum "quoted"',
  perception: 'one\ntwo\n\nCaf\u00e9 \u65e5\u672c \ud83d\ude00', reality: '', opportunity: 'x'.repeat(200000),
};

test('opens a file written by the Python program', async () => {
  assert.deepEqual(await decryptEntry(FIXTURE, KEY), {
    word: 'Fixture', date: '2021-01-12_125935PM', summary: 'Written by journal.py',
    perception: 'Line one\nCaf\u00e9, \u65e5\u672c\u8a9e, \ud83d\ude00',
    reality: '"quotes" and \\slashes\\', opportunity: '',
  });
});

test('an entry survives a save and an open', async () => {
  assert.deepEqual(await decryptEntry(await encryptEntry(ENTRY, KEY), KEY), ENTRY);
});

test('saved files match the format in the spec, checked with other crypto code', async () => {
  const file = JSON.parse(await encryptEntry(ENTRY, KEY));
  assert.deepEqual(Object.keys(file), ['cipher_text', 'salt', 'nonce', 'tag']);
  const raw = Object.fromEntries(Object.entries(file).map(([k, v]) => [k, Buffer.from(v, 'base64')]));
  assert.deepEqual([raw.salt.length, raw.nonce.length, raw.tag.length], [16, 16, 16]);
  const opener = createDecipheriv('aes-256-gcm', scryptSync(KEY, raw.salt, 32, { N: 16384, r: 8, p: 1 }), raw.nonce);
  opener.setAuthTag(raw.tag);
  const plain = Buffer.concat([opener.update(raw.cipher_text), opener.final()]);
  assert.deepEqual(JSON.parse(plain.toString('utf8')), ENTRY);
});

test('every save uses a new salt and nonce', async () => {
  const [a, b] = (await Promise.all([encryptEntry(ENTRY, KEY), encryptEntry(ENTRY, KEY)])).map(JSON.parse);
  assert.notEqual(a.salt, b.salt);
  assert.notEqual(a.nonce, b.nonce);
});

test('a wrong key and a changed file are refused', async () => {
  await assert.rejects(decryptEntry(FIXTURE, KEY + 'x'), { code: 'key' });
  const file = JSON.parse(FIXTURE);
  file.cipher_text = (file.cipher_text[0] === 'A' ? 'B' : 'A') + file.cipher_text.slice(1);
  await assert.rejects(decryptEntry(JSON.stringify(file), KEY), { code: 'key' });
});

test('files that are not journal entries are refused', async () => {
  for (const text of ['', 'hello', 'null', '[]', '{"salt":"AA=="}']) {
    await assert.rejects(decryptEntry(text, KEY), { code: 'format' });
  }
});

test('every quote has text and a source', () => {
  assert.ok(globalThis.JournalQuotes.length > 200);
  for (const [text, by] of globalThis.JournalQuotes) assert.ok(text && by && !text.includes('|'), text);
});

test('cbt-journal.html is up to date (run node tools/build.js)', () => {
  const built = fs.readFileSync(path.join(ROOT, 'cbt-journal.html'), 'utf8').replace(/\r\n/g, '\n');
  assert.equal(built, require('../tools/build.js').build());
  assert.doesNotMatch(built, /<script src|<link /);
});
