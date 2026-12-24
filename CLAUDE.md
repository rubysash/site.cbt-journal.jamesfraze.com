# CLAUDE.md

This repo follows D:\sites\_standards\standard.md, loaded through
D:\sites\CLAUDE.md. The rules below are this repo's own.

## What this project is

CBT Journal: a static browser app that saves encrypted journal entries as JSON
files on the user's device. Ported from `D:\v\EncryptedJournal\journal.py`.

## Source of truth

- `docs/ref-spec.md`: the design, the file format and the privacy rules.
- `index.html`, `style.css` and `js/` are the app. `cbt-journal.html` is built
  from them.

## Commands

- Dev server: `npx wrangler dev --port 8793 --infer-origin-from-routes=false`
- Tests: `node --test "tests/*.test.js"`
- Build the download file: `node tools/build.js`

## Repo rules

- The file format never changes in a way that stops an old entry opening.
  `tests/fixtures/python-v3.json` was written by the Python program; never
  regenerate it from this app.
- Plain scripts only, no modules: the app must run from a file on disk.
- No network requests, no third-party scripts, no storing an unsaved entry.
- `js/scrypt.js` is an unmodified library file. Do not edit it.
- Any app change raises the version: the line at the top and the `download` name
  in `index.html`, and the file name in `_headers`. A test checks they match.
- Run the build after any app change and commit `cbt-journal.html` with it.
- A new public file must be added to `.assetsignore`.
