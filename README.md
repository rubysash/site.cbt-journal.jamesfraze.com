# CBT Journal

A private thought journal that runs in the browser. It walks you through one
event (what you felt, what the facts are, what you can do better) and saves the
entry to your device as an encrypted JSON file. Nothing is sent anywhere.

## Use it offline

1. Download `cbt-journal.html`. That one file is the whole app.
2. Open it in Chrome, Edge, Firefox or Safari on a computer.
3. To save: fill in the form, type a key twice, press Save.
4. To read an entry: type its key, press Open, pick the JSON file.

There is no way to recover a lost key. On a phone, use the hosted page.

Files from the Python EncryptedJournal 3.00 open here, and files saved here
open there.

## Work on it

- Serve it: `npx wrangler dev --port 8793 --infer-origin-from-routes=false`
- Test it: `node --test "tests/*.test.js"`
- After any change to `index.html`, `style.css` or `js/`: `node tools/build.js`

The spec is `docs/ref-spec.md`. Hosting is a Cloudflare Worker built from
`main`, set up in `wrangler.toml`.

MIT License. Includes scrypt-js by Richard Moore, also MIT.
