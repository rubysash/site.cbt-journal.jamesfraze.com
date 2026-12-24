# Lab 3: make a plan

**Goal:** decide what to build before building it.
**Needs:** Lab 2, and Claude open in `my-journal`.

## 1. Why JavaScript?

Python needs an install. JavaScript runs in every web browser. So a website
works for everyone, even on a phone.

## 2. Let Claude ask you questions

Ask Claude:

```
I want to turn journal.py into a website that runs in the browser. Do not write code yet.

Ask me questions first, one at a time, in simple words. For each one, tell me which answer you would pick and why. Stop after six questions.
```

Not sure? Say "your pick is fine".

## 3. Get the plan in writing

Ask Claude:

```
Write the plan in docs/plan.md. One page, simple words. Use these rules:
- The website lives in a folder named public.
- Plain HTML, CSS and JavaScript. It must work when I double-click public/index.html.
- Nothing I type is ever sent anywhere or stored by the browser.
- It opens files made by the old Python program.
- List what we will NOT build.
- List how we will know it works.
```

## 4. Check it worked

Open `docs/plan.md` and read it.

- Is anything in there that you did not ask for? Tell Claude to cut it.
- Does it say what you will **not** build?

## 5. Save it

Ask Claude:

```
Commit the plan and tests/old-entry.json. If git needs a name and email, ask me for them.
```

Your email can be seen by anyone if your repo is public. GitHub gives you a
private one: [email settings](https://github.com/settings/emails), then turn on
**Keep my email addresses private** and copy the address it shows.

## You learned

Fixing a plan takes a minute. Fixing the wrong app takes a day.

**Ours:** [the plan we wrote](../ref-spec.md). It grew as we went.

Next: [Lab 4, build it](lab-4-build-it.md)
