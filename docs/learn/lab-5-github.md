# Lab 5: save it on GitHub

**Goal:** a safe copy of your work online.
**Needs:** Lab 4, and a GitHub account.

## 1. Lock your account

Turn on two-step login in
[GitHub security settings](https://github.com/settings/security).

## 2. Make an empty repo

1. Go to https://github.com/new .
2. Name it `my-journal`.
3. Pick **Private**. You can make it public later.
4. Add nothing else: no README, no license.
5. Press **Create repository**.

## 3. Look before you send

Ask Claude:

```
Before I put this on GitHub, look through every file and every commit for passwords, keys, my real journal entries or anything private. Show me what you find.
```

## 4. Send it

Ask Claude, with your own GitHub name:

```
Connect this folder to https://github.com/YOUR-NAME/my-journal.git as origin and push main.
```

A browser window may ask you to sign in. Do it.

**Mac or Linux asks for a password?** GitHub does not take your password there.
Install [GitHub CLI](https://cli.github.com/), then type these two lines and try
again:

```
gh auth login
```

```
gh auth setup-git
```

## 5. Check it worked

Reload your repo's page. Your files are there, and it says **Private**.

## You learned

A commit saves on your computer. A push sends it to GitHub. You need both.

Next: [Lab 6, put it on the internet](lab-6-go-live.md)
