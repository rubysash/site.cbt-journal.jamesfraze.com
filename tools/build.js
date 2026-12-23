// Writes cbt-journal.html: the whole app in one file, for download.
// Run after any change to index.html, style.css or js/: node tools/build.js
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');

const ROOT = path.join(__dirname, '..');
const read = (name) => fs.readFileSync(path.join(ROOT, name), 'utf8').replace(/\r\n/g, '\n');
const hash = (text) => `'sha256-${createHash('sha256').update(text).digest('base64')}'`;

function build() {
  const scripts = [];
  const styles = [];
  let html = read('index.html').replace(/ *<!-- web-only -->[\s\S]*?<!-- \/web-only -->\n/g, '');
  html = html.replace(/ *<!-- file-only\n([\s\S]*?) *\/file-only -->\n/g, '$1');
  html = html.replace(/<link rel="stylesheet" href="([^"]+)">/g, (_, name) => {
    const text = '\n' + read(name);
    styles.push(hash(text));
    return `<style>${text}</style>`;
  });
  // The pictures go in as text, so the one file needs nothing else.
  const photos = fs.readdirSync(path.join(ROOT, 'img')).filter((name) => name.endsWith('.webp')).sort()
    .map((name) => `"${path.parse(name).name}": "data:image/webp;base64,${fs.readFileSync(path.join(ROOT, 'img', name)).toString('base64')}"`);
  const pictures = `\nglobalThis.JournalPhotos = {\n${photos.join(',\n')}\n};\n`;
  scripts.push(hash(pictures));
  html = html.replace('<!-- photos -->', () => `<script>${pictures}</script>`);
  html = html.replace(/<script src="([^"]+)"><\/script>/g, (_, name) => {
    let text = '\n' + read(name);
    // The MIT license asks for its notice in every copy.
    if (name === 'js/scrypt.js') text = `\n/* scrypt-js 3.0.1\n${read('js/scrypt.LICENSE.txt')}*/${text}`;
    if (/<\/script|<!--/i.test(text)) throw new Error(`${name} cannot be inlined`);
    scripts.push(hash(text));
    return `<script>${text}</script>`;
  });
  // Only this code runs, and nothing can be sent anywhere.
  const policy = `default-src 'none'; script-src ${scripts.join(' ')}; style-src ${styles.join(' ')}; img-src data:; base-uri 'none'; form-action 'none'`;
  html = html.replace('<meta charset="utf-8">\n',
    (tag) => `${tag}  <meta http-equiv="Content-Security-Policy" content="${policy}">\n`);
  return html;
}

module.exports = { build };
if (require.main === module) {
  fs.writeFileSync(path.join(ROOT, 'cbt-journal.html'), build());
  console.log('cbt-journal.html written');
}
