# Lab 4: build it

**Goal:** a journal that works in your browser.
**Needs:** Lab 3, and Claude open in `my-journal`.

Build in small steps. Check each one.

## 1. The lock

Browsers can scramble files, but they are missing one piece, called scrypt. It
turns your key into a stronger one. Someone already wrote it, so we get it with
npm.

Ask Claude:

```
Build only the encryption from docs/plan.md, in public/js/crypto.js.
- Get scrypt-js 3.0.1 with npm and copy its scrypt.js into public/js without changing it. Keep its license.
- Use the browser's own AES-GCM, with a new random salt and nonce for every save.
- Make sure git ignores node_modules.
- Write tests in tests/crypto.test.js that run with: node --test
- One test must open tests/old-entry.json with the key "test key 12345".
Run the tests and show me the result.
```

You do not need to know words like AES-GCM, salt or nonce. They tell Claude
which lock to use.

**Check it worked.** Type `/exit`, then:

```
node --test
```

You want `fail 0`, and `pass` must be 1 or more. Type `claude` to go back in.

## 2. The page

Ask Claude:

```
Now build the page from docs/plan.md in public: index.html, style.css and js/app.js. It needs buttons for New, Open and Save. Use very few words on the page. Tell me how to open it.
```

**Check it worked.** Open the `public` folder and double-click `index.html`.

1. Write something, type a key twice, and press Save.
2. Open the saved file in a text editor. Can you read your writing? You should
   not be able to.
3. Press New, then open the file with your key. Is it back?
4. Try a wrong key. It should say no.
5. Does anything look odd? Tests cannot see. You can.

## 3. Fix what is wrong

Say exactly what you see. "It is broken" is hard to fix. This is easy to fix:

```
When I press Save with no key, nothing happens. I want a message that says what is missing.
```

## 4. Save it

```
Run the tests. If they pass, commit this.
```

## You learned

Small steps. Test each one. Save when it works.

**Ours:** [the code from this step](https://github.com/rubysash/site.cbt-journal.jamesfraze.com/tree/c3ea766).

## If it goes wrong

- **Claude made a mess:** ask "Put everything back to my last commit. Tell me
  what I will lose first."

Next: [Lab 5, save it on GitHub](lab-5-github.md)
