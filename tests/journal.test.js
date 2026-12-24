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
for (const name of ['quotes', 'scenes', 'themes', 'feelings', 'credits']) require(`../js/${name}.js`);
const { encryptEntry, decryptEntry } = globalThis.JournalCrypto;

// Written by journal.py's own encrypt(). A throwaway key, not a secret.
const KEY = 'test key: p\u00e4ssw\u00f6rd';
const FIXTURE = fs.readFileSync(path.join(__dirname, 'fixtures', 'python-v3.json'), 'utf8');
const ENTRY = {
  word: 'Word', date: '2026-12-23_040506PM', summary: 'Sum "quoted"',
  signs: 'Shaking; Headache', body: 'tight', friend: 'You are not alone.',
  perception: 'one\ntwo\n\nCaf\u00e9 \u65e5\u672c \ud83d\ude00', reality: '', opportunity: 'x'.repeat(200000),
};

test('opens a file written by the Python program', async () => {
  assert.deepEqual(await decryptEntry(FIXTURE, KEY), {
    word: 'Fixture', date: '2021-01-12_125935PM', summary: 'Written by journal.py',
    perception: 'Line one\nCaf\u00e9, \u65e5\u672c\u8a9e, \ud83d\ude00',
    reality: '"quotes" and \\slashes\\', opportunity: '', signs: '', body: '', friend: '',
  });
});

test('an entry survives a save and an open', async () => {
  assert.deepEqual(await decryptEntry(await encryptEntry(ENTRY, KEY), KEY), ENTRY);
});

test('saved files match the format in the spec, checked with other crypto code', async () => {
  const file = JSON.parse(await encryptEntry(ENTRY, KEY));
  assert.deepEqual(Object.keys(file), ['scrypt_n', 'cipher_text', 'salt', 'nonce', 'tag']);
  assert.equal(file.scrypt_n, 131072);
  delete file.scrypt_n;
  const raw = Object.fromEntries(Object.entries(file).map(([k, v]) => [k, Buffer.from(v, 'base64')]));
  assert.deepEqual([raw.salt.length, raw.nonce.length, raw.tag.length], [16, 16, 16]);
  const opener = createDecipheriv('aes-256-gcm', scryptSync(KEY, raw.salt, 32, { N: 131072, r: 8, p: 1, maxmem: 300e6 }), raw.nonce);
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
  const heavy = JSON.stringify({ ...JSON.parse(FIXTURE), scrypt_n: 2 ** 30 });
  for (const text of ['', 'hello', 'null', '[]', '{"salt":"AA=="}', heavy]) {
    await assert.rejects(decryptEntry(text, KEY), { code: 'format' });
  }
});

test('scrypt gives the answers published in RFC 7914', () => {
  const bytes = (text) => new Uint8Array(Buffer.from(text));
  for (const [key, salt, n, r, p, start] of [
    ['', '', 16, 1, 1, '77d6576238657b203b19ca42c18a0497'],
    ['password', 'NaCl', 1024, 8, 16, 'fdbabe1c9d3472007856e7190d01e9fe'],
    ['pleaseletmein', 'SodiumChloride', 16384, 8, 1, '7023bdcb3afd7348461c06cd81fd38eb'],
  ]) {
    const out = globalThis.scrypt.syncScrypt(bytes(key), bytes(salt), n, r, p, 64);
    assert.equal(Buffer.from(out).toString('hex').slice(0, 32), start);
  }
});

test('every quote has text and a source', () => {
  assert.ok(globalThis.JournalQuotes.length > 200);
  for (const [text, by] of globalThis.JournalQuotes) assert.ok(text && by && !text.includes('|'), text);
});

test('there are 51 themes, each readable, with its background in place', () => {
  const { THEMES, colors, contrast } = globalThis.JournalThemes;
  const themes = Object.values(THEMES);
  assert.equal(themes.length, 51);
  const photos = themes.filter((t) => t.background === 'photo').map((t) => t.id);
  const scenes = themes.filter((t) => t.background === 'scene').map((t) => t.id);
  assert.deepEqual(fs.readdirSync(path.join(ROOT, 'img')).sort(), photos.map((id) => id + '.webp').sort());
  assert.deepEqual(globalThis.JournalCredits.map((c) => c.theme).sort(), [...photos].sort());
  assert.deepEqual([...globalThis.JournalScenes.ids].sort(), scenes.sort());
  // A theme with no picture or scene belongs under Just colors, and only there.
  for (const t of themes) assert.equal(t.group === 'Just colors', !['photo', 'scene'].includes(t.background), t.id);
  for (const theme of themes.filter((t) => t.mode)) {
    const c = colors(theme);
    const pairs = [['--ink', '--card'], ['--ink', '--field'], ['--ink', '--plain-bg'], ['--ink', '--secret-bg'],
      ['--soft', '--card'], ['--soft', '--plain-bg'], ['--soft', '--secret-bg'], ['--action', '--card'],
      ['--action', '--field'], ['--on-action', '--action'], ['--plain', '--card'], ['--plain', '--plain-bg'],
      ['--secret', '--card'], ['--secret', '--secret-bg']];
    for (const [a, b] of pairs) assert.ok(contrast(c[a], c[b]) >= 4.5, `${theme.id} ${a} on ${b}: ${contrast(c[a], c[b]).toFixed(2)}`);
  }
});

test('the theme cookie is read safely', () => {
  const { parse } = globalThis.JournalThemes;
  assert.deepEqual(parse('a=b; theme=hacker.still'), { id: 'hacker', still: true });
  assert.deepEqual(parse('theme=ocean; a=b'), { id: 'ocean', still: false });
  for (const bad of ['', 'theme=nope', 'theme=constructor', 'mytheme=ocean', 'theme=ocean<']) {
    assert.deepEqual(parse(bad), { id: 'classic', still: false });
  }
});

test('a shared theme link works, and only for a theme that exists', () => {
  const { choose, link, THEMES } = globalThis.JournalThemes;
  for (const id of Object.keys(THEMES)) assert.equal(choose('theme=ocean', new URL(link(id)).search).id, id);
  assert.deepEqual(choose('theme=ocean.still', '?theme=cat'), { id: 'cat', still: true, linked: true });
  for (const bad of ['', '?theme=', '?theme=nope', '?theme=constructor', '?theme=<b>', '?other=cat']) {
    assert.deepEqual(choose('theme=ocean', bad), { id: 'ocean', still: false });
  }
});

test('the signs can be stored as one line and read back', () => {
  const signs = globalThis.JournalSigns.map(([sign]) => sign);
  assert.equal(new Set(signs).size, signs.length);
  for (const [sign, feelings] of globalThis.JournalSigns) assert.ok(feelings && !sign.includes(';'), sign);
});

test('the page, the download and its file name all give one version', () => {
  const page = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const lines = page.match(/Version \d+\.\d+, \w+ \d+, \d{4}/g);
  assert.equal(lines.length, 2);
  assert.equal(lines[0], lines[1]);
  const name = `cbt-journal-${/\d+\.\d+/.exec(lines[0])[0]}.html`;
  assert.ok(page.includes(`download="${name}"`));
  assert.ok(fs.readFileSync(path.join(ROOT, '_headers'), 'utf8').includes(`filename="${name}"`));
  const built = fs.readFileSync(path.join(ROOT, 'cbt-journal.html'), 'utf8');
  assert.equal(built.split(lines[0]).length, 2);
  assert.match(built, /This is a downloaded copy/);
});

test('no browser may remember what is typed', () => {
  const page = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const boxes = page.match(/<(input|textarea) [^>]*>/g).filter((box) => !/type="(file|checkbox)"/.test(box));
  assert.equal(boxes.length, 10);
  for (const box of boxes) {
    assert.match(box, /autocomplete="off"/, box);
    if (!box.includes('type="password"')) assert.match(box, /spellcheck="false" writingsuggestions="false"/, box);
  }
});

test('cbt-journal.html is up to date (run node tools/build.js)', () => {
  const built = fs.readFileSync(path.join(ROOT, 'cbt-journal.html'), 'utf8').replace(/\r\n/g, '\n');
  assert.equal(built, require('../tools/build.js').build());
  assert.doesNotMatch(built, /<script src|<link /);
});
