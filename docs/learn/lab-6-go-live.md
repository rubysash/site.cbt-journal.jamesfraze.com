# Lab 6: put it on the internet

**Goal:** a real web address you can send to a friend.
**Needs:** Lab 5, and a Cloudflare account.

Cloudflare watches your GitHub repo. Every push puts the new version online.

## 1. Tell Cloudflare what to show

Ask Claude:

```
Get this ready for Cloudflare Workers as a plain static site.
- Add wrangler.jsonc with the name my-journal, yesterday's date as compatibility_date, and assets from ./public. No Worker code and no build step.
- Add public/_headers with a strict Content-Security-Policy, so the page can load only its own files and send nothing.
- Make sure git ignores .wrangler.
- Test it with: npx wrangler dev
Give me the link to try, and wait.
```

`_headers` is a list of rules the browser must follow.

Open the link, usually http://localhost:8787 . Save and open an entry. Then:

```
It works. Stop the server, commit and push.
```

## 2. Connect Cloudflare

1. Open [Workers & Pages](https://dash.cloudflare.com/?to=/:account/workers-and-pages).
2. Press **Create application**, then **GitHub**.
3. Let it see **Only select repositories** and pick `my-journal`.
4. Name: `my-journal`. It must match the name in `wrangler.jsonc`.
5. Build command: leave it empty.
6. Deploy command: `npx wrangler deploy`.
7. Press **Save and Deploy**.

Buttons move sometimes. Look for the same words.

## 3. Check it worked

Your address looks like `https://my-journal.YOUR-NAME.workers.dev`. It is on the
Worker's page. Open it on your phone.

Then add `/journal.py` to the end of the address. You should see "not found".
Only the `public` folder is online.

## 4. Change something

Ask Claude:

```
Change the title color on the page. Then commit and push.
```

Wait a minute and reload your site. The new color is there.

## You learned

Ask, look, commit, push, live. That is the whole loop.

## If it goes wrong

- **The build failed:** copy the end of the log and paste it to Claude.
- **The old page still shows:** wait a minute and reload.

Next: [Lab 7, add a feature](lab-7-add-a-feature.md)
