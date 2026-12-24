# Lab 9: use your own address

**Goal:** `journal.example.com` in place of `workers.dev`.
**Needs:** Lab 6, and a domain name. A domain costs money every year, about $10
for a .com.

`example.com` means your domain.

## 1. Get a domain

Buy one from Cloudflare on the
[Register domains](https://dash.cloudflare.com/?to=/:account/registrar/register)
page. It shows the price first.

**Check it worked:** the domain says **Active** in Cloudflare.

## 2. Add the address

Ask Claude:

```
In wrangler.jsonc add a route: pattern journal.example.com with custom_domain true. Set workers_dev and preview_urls to false, so there is only one address. Commit and push.
```

Your old `workers.dev` address stops working. Send friends the new one.

## 3. Check it worked

Wait for the build to finish, then open `https://journal.example.com`.

**"Site not found"?** We got that too. Your computer remembers that the address
did not exist. Wait 30 minutes, or try your phone with Wi-Fi off.

## 4. Turn off extra tracking

Cloudflare can add its own visitor counter to sites on your domain. Ask Claude:

```
In public/_headers, set Cache-Control to: public, max-age=0, must-revalidate, no-transform. Commit and push. Then check the live page has no script from cloudflareinsights.com.
```

## You learned

An address is just a name that points to your site. You can change it without
touching the app.

[Back to the list](README.md)
