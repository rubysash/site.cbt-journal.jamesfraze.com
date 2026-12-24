# CBT Journal

When your thoughts spiral, look at one event with logic and change how you see
it. One event, one entry, until it is a habit. Based on the thought record used
in cognitive behavioral therapy (CBT).

Use it: https://cbt-journal.jamesfraze.com

## Each entry

1. What happened
2. What I felt and thought
3. How it showed up in my body
4. The facts
5. What I would tell a friend
6. What I can do better

It saves to your device as an encrypted file. Only your key opens it.

## Privacy

| What we did | Check it in |
|---|---|
| No code that sends data | `js/` |
| The browser is told to block outside connections | `_headers` |
| AES-256-GCM, with a scrypt key (N=2^17, r=8, p=1) and a new salt and nonce each save | `js/crypto.js` |
| Unsaved writing is never stored; the one cookie holds your theme | `js/app.js`, `js/themes.js` |
| Leaving the page clears the form and key | `pagehide` in `js/app.js` |
| Autofill, spell check and browser writing help are off | `index.html` |
| scrypt-js 3.0.1, unmodified, tested against RFC 7914 | `js/scrypt.js`, `tests/` |

On December 23, 2026 we typed into Chrome, Edge and Firefox on Windows, killed
them, and searched their files. Nothing from the form was there.

## Limits

- A lost key cannot be recovered. A weak one can be guessed.
- The file name shows its word and date.
- Keyloggers, screen recorders and some browser extensions can see you type.
- The host, Cloudflare, sees your visit and theme, not your writing.
- A website can change. A downloaded copy cannot.

## Check it yourself

**Offline:** download the app, turn off your internet, and use it.

**With an AI:** give it the
[source code](https://github.com/rubysash/site.cbt-journal.jamesfraze.com/archive/refs/heads/main.zip)
and paste this:

```
Review this journal app's code for privacy. Ignore the README and comments.
1. Can anything I type leave my device, or be stored outside the file I save?
2. Is the encryption in js/crypto.js done correctly?
3. Is any code hidden or surprising?
Quote the lines that prove each answer, and list every weakness.
```

**The download:** run `node tools/build.js` in the source folder. The
`cbt-journal.html` it makes should be identical to the one from the site.

## Share a theme

Add its name to the address: https://cbt-journal.jamesfraze.com/?theme=cat

## Build it yourself

New to coding and AI? [Nine short labs](docs/learn/README.md) show how this was
made from an old Python program, step by step.

## Work on it

- Serve: `npx wrangler dev --port 8793 --infer-origin-from-routes=false`
- Test: `node --test "tests/*.test.js"`
- Build the download after any change: `node tools/build.js`
- Design: `docs/ref-spec.md`

Old entries, and files from the Python EncryptedJournal 3.00, open here. The
Python program cannot open files saved by version 5.3 or later.

MIT License. Picture credits and licenses are in `js/credits.js`.
