# CBT Journal

When something upsets you, emotion can take over and your thoughts can spiral.
This journal helps you slow down and look at one event with logic, so you can
change how you see it. It is meant to become a habit: one event, one entry, as
often as you need it.

Use it at https://cbt-journal.jamesfraze.com or download it and run it offline.
It is free, with no account and no ads.

It is based on cognitive behavioral therapy (CBT), which works with the link
between what you think, what you feel and what you do. Writing down an event, the
thoughts and feelings it set off, and the facts is a common CBT exercise, often
called a thought record.

This is a self-help writing tool. It is not therapy, a diagnosis or medical
care, and it does not replace a counselor. If you might hurt yourself or someone
else, call your emergency number now. In the US you can call or text 988.

## What it does

Each entry walks you through one event:

1. **What happened**, in one line.
2. **What I felt and thought**, from my point of view.
3. **How it showed up in my body.** Tick signs such as a racing heart or a tight
   jaw, and see feelings that often go with them. This helps you name yours.
4. **The facts**, as an outsider could verify them.
5. **What I would tell a friend** who came to me with this feeling.
6. **What I can do better**, even if it is one small step.

Then it encrypts the entry with a key you choose and saves it as a file on your
own device. Open the file later with the same key to see how your view changed.

There are also guiding questions (Sample), quotes (Ideas) and 51 themes.

## How your writing is protected

Your writing is never sent to us. There is no server that could receive it.

| Precaution | Where to check |
|---|---|
| The code has no command that sends data. | `js/` |
| A security policy tells the browser to block background connections, form posts and outside scripts, even if the code had a mistake. | `_headers`, and the first lines of `cbt-journal.html` |
| Entries are encrypted on your device with AES-256-GCM. The encryption key is made from yours with scrypt at the strength OWASP asks for (N=2^17, r=8, p=1), which slows down guessing. Every save uses a new random salt and nonce, and a changed file is refused. | `js/crypto.js` |
| Unsaved writing is never stored. The only cookie holds your theme. | `js/app.js`, and `save` in `js/themes.js` |
| Leaving the page clears your writing and key, so the Back button shows an empty form. | `pagehide` in `js/app.js` |
| Autofill, spell check and browser writing help are off for your writing, because some browsers save text or send it to a service. | `index.html` |
| No analytics, ads or outside code. The host is told not to add its own. | `_headers` |
| The one library, scrypt-js 3.0.1, is an unmodified copy, and the tests hold it to the answers published in RFC 7914. AES and random numbers come from the browser itself. | `js/scrypt.js`, `tests/` |

We also typed a marker into the form in Chrome, Edge and Firefox, shut the
browser down as if it had crashed, and searched its files. Nothing typed in the
form was there. An ordinary text box, tested beside it, was saved to disk by all
three. This was done on Windows on December 23, 2026. Safari and phones were not
tested this way.

## What it cannot protect

- **A lost key.** Nobody can open the entry without it, including us.
- **A weak key.** Someone who has the file can keep guessing. New entries need at
  least 12 characters. A short sentence such as `12 Horse Jumps Every Day!` is
  easier to remember than `@)!&U#$:L:F@@#$Forgot`, and its length makes it hard
  to guess. Make up your own: the app refuses that example.
- **The file name.** It shows the word and date you typed.
- **An open page.** Close it when you walk away.
- **An unsafe device.** Keyloggers, screen recorders and some browser extensions
  can see what you type. Copied text can stay in the clipboard history.
- **The fact that you visited.** The site is hosted by Cloudflare, which, like
  any host, sees your internet address, the page requests and the theme cookie.
  It does not see your writing. Your browser history also shows the visit.
- **A changed website.** Whoever controls a site can change its code. A
  downloaded copy never changes, so it is the safer choice if this worries you.

## Do not just trust us, check

**Try it with no internet.** Download the app, turn off your connection, then
write, save and open an entry. It all works.

**Watch it.** Press F12, open the Network tab, then write and save an entry.
Changing to a picture theme loads that picture from this site. Nothing else
should leave.

**Ask an AI to review it.** Download the
[source code](https://github.com/rubysash/site.cbt-journal.jamesfraze.com/archive/refs/heads/main.zip),
give your AI the files below, and paste this:

```
Review this journal app as a skeptical security reviewer. Do not trust the
README or the code comments. Judge only what the code does.

1. Can anything the user types leave the device? Look for fetch, XMLHttpRequest,
   WebSocket, sendBeacon, forms, image or link addresses built from user text,
   and changes to the page address.
2. Is anything the user types stored outside the file they save? Look at
   cookies, localStorage, sessionStorage and IndexedDB.
3. Is the encryption used correctly? Check the salt, the nonce, scrypt and
   AES-GCM in js/crypto.js.
4. Does the security policy in _headers block what it claims to?
5. Is there hidden, scrambled or surprising code?

For each answer, quote the file and line that proves it. List every weakness you
find, and say what you could not check.
```

Files to give it: `index.html`, `_headers`, `tools/build.js`, and from `js/`:
`app.js`, `crypto.js`, `themes.js`, `scenes.js`, `scrypt.js`, `feelings.js`,
`quotes.js` and `credits.js`. An AI can miss things or be wrong, so ask more than
one, or ask a person who knows web security.

**Check that the download matches this code.** With Node.js installed, run this
in the source folder. It builds the download again from the source:

```
node tools/build.js
```

Then compare the new `cbt-journal.html` with the one you downloaded from the
site. If both are the same version, they should be identical.

**Check the library.** Compare `js/scrypt.js` with `scrypt.js` in the
[scrypt-js 3.0.1 package](https://www.npmjs.com/package/scrypt-js/v/3.0.1).

Found a problem?
[Open an issue](https://github.com/rubysash/site.cbt-journal.jamesfraze.com/issues).
Issues are public, so never paste a journal entry or a key.

## Use it offline

1. Download the app from the site, or `cbt-journal.html` from this repo. That
   one file is the whole app. Its version is at the top of the page.
2. Open it in Chrome, Edge, Firefox or Safari on a computer. On a phone, use the
   site instead.
3. To save: fill in the form, type a key twice, press Save.
4. To read an entry: type its key, press Open, pick the file.

A downloaded copy does not update itself, and most browsers forget its theme.

Files from the older Python program, EncryptedJournal 3.00, and from older
versions of this app open here. Files saved by version 5.3 or later do not open
in the Python program, because their encryption is stronger.

## Work on it

- Serve it: `npx wrangler dev --port 8793 --infer-origin-from-routes=false`
- Test it: `node --test "tests/*.test.js"`
- After any change to `index.html`, `style.css`, `img/` or `js/`: `node tools/build.js`
- To add a theme, add a row to `js/themes.js`. A picture goes in `img/<id>.webp`
  with its credit in `js/credits.js`. A drawn scene goes in `js/scenes.js`.

The full design is in `docs/ref-spec.md`. Hosting is a Cloudflare Worker built
from `main`, set up in `wrangler.toml`.

## License

MIT for the code. Includes scrypt-js by Richard Moore, also MIT. The pictures in
`img/` keep their own licenses, listed in `js/credits.js`.
