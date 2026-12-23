# CBT Journal

A private thought journal that runs in the browser. It walks you through one
event (what you felt, what the facts are, what you can do better) and saves the
entry to your device as an encrypted JSON file. Nothing is sent anywhere.

## Use it offline

1. Download the app from the site, or `cbt-journal.html` from this repo. That
   one file is the whole app. Its version is at the top of the page.
2. Open it in Chrome, Edge, Firefox or Safari on a computer.
3. To save: fill in the form, type a key twice, press Save.
4. To read an entry: type its key, press Open, pick the JSON file.

The browser may not remember your theme in the downloaded file.

There is no way to recover a lost key. On a phone, use the hosted page.

Files from the Python EncryptedJournal 3.00 open here. Files saved here open
there without the newer fields.

## Themes

There are 51, saved in one cookie that holds the theme and nothing else. To add
one, add a row to `js/themes.js`. A picture goes in `img/<id>.webp` with its
credit in `js/credits.js`; a drawn scene goes in `js/scenes.js`.

## Work on it

- Serve it: `npx wrangler dev --port 8793 --infer-origin-from-routes=false`
- Test it: `node --test "tests/*.test.js"`
- After any change to `index.html`, `style.css`, `img/` or `js/`: `node tools/build.js`

The spec is `docs/ref-spec.md`. Hosting is a Cloudflare Worker built from
`main`, set up in `wrangler.toml`.

MIT License for the code. Includes scrypt-js by Richard Moore, also MIT. The
pictures in `img/` keep their own licenses, listed in `js/credits.js`.
