# Lab 8: check that it is safe

**Goal:** find problems before someone else does.
**Needs:** Lab 7.

"It works" and "it is safe" are different. We found four real problems at this
step.

## 1. Check it yourself

**Does it send anything?**

1. Open your site and press **F12** (Cmd+Option+I on a Mac).
2. Click **Network**.
3. Write and save an entry.

Only your own site should be in the list. A red `favicon.ico` line is harmless.

**Does it work offline?** Turn off your Wi-Fi with the page open. Save an entry
and open it again.

**Does it forget?** Type something. Go to another website, then press **Back**.
Your writing should be gone.

Ours was not gone. The key was still there too! If yours is not gone, ask
Claude:

```
When I leave the page and press Back, my writing is still there. Clear the form and the key when the page is left. Add a test.
```

## 2. Get a fresh pair of eyes

The Claude that wrote the code thinks it is good. Type `/clear` to start fresh.
Then ask Claude:

```
You did not write this code. Review it like a tough security expert. Ignore the comments and the README.
1. Can anything I type leave my device?
2. Is it stored anywhere besides the file I save?
3. Is the encryption done right? Compare the scrypt settings to what OWASP says today.
4. Is public/js/scrypt.js the same as the one from npm?
5. Does the Content-Security-Policy block what it should?
Show me the line that proves each answer. List problems, worst first. Do not fix anything yet.
```

OWASP is a group that writes safety rules for websites.

## 3. Check the checker

Pick one problem. Ask: "Show me how to see that myself." If you cannot see it,
it may not be real.

## 4. Fix them one at a time

```
Fix problem 1 only. Add a test that would have caught it. Old files must still open.
```

Run the tests, commit, push. Then do the next one.

## 5. Check the parts you did not write

```
Run npm audit and explain the result in one sentence.
```

It looks for known problems in code you downloaded.

## 6. Look at the live site

The live site can be different from your computer. Ask Claude:

```
Look at my live site, https://my-journal.YOUR-NAME.workers.dev . List every file it loads and every header it sends. Is anything there that is not in my code?
```

## What we found in ours

| Problem | Fix |
| --- | --- |
| Back showed the writing and the key | Clear both when you leave |
| The lock was 8 times weaker than experts say | Made it stronger |
| Our host added its own tracking script | Turned it off |
| Moving pictures ignored "less motion" | Made them stop |

No check finds everything. If many people will trust your app, ask a real
security person.

## You learned

Test it yourself. Ask a fresh AI. Make it prove what it says.

**You did it.** You turned an old program into a real website.

Want your own address? [Lab 9](lab-9-your-own-address.md)
