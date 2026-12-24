# Lab 7: add a feature

**Goal:** make it yours.
**Needs:** Lab 6.

**One feature at a time.** For each one: ask, look, test, commit, push.

To look at your page in this lab, ask Claude:

```
Start npx wrangler dev and give me the link.
```

Do not double-click the file now. Themes are not remembered that way.

## Feature 1: themes

Ask Claude:

```
Add a theme menu with 6 themes. Use 3 calm ones and 3 fun ones. Draw the backgrounds as SVG files in public.
- They must work with the rules in public/_headers. Do not loosen those rules.
- Save the choice in one cookie that holds only the theme name.
- Text must be easy to read in every theme.
- Movement stops if the person's device asks for less motion.
Tell me your plan and wait for my OK.
```

**Check it worked:** try all six. Reload. Did it remember?

## Feature 2: a new question

Our counselor asked for these. Ask Claude:

```
Add two new parts to the form:
1. "How does the feeling show up in my body?" with boxes to tick, like racing heart, tight jaw and tired. Show which feelings each one often goes with.
2. "If a friend came to me with this feeling, what would I tell them?"
Save them locked with the rest. Old files must still open. Add a test for that.
```

**Check it worked:** save an entry, open it, and see both parts come back. Then
open your old test file.

## Feature 3: share a theme

Do feature 1 first. Ask Claude:

```
Let me share a theme with a link, like /?theme=ocean. Ignore names that do not exist.
```

**Check it worked:** push, then open your live site with `/?theme=` and a theme
name on the end. Then try a made-up name.

## Feature 4: make it work on a phone

Ask Claude:

```
Check the page at 320, 390 and 820 pixels wide. Nothing may be cut off or scroll sideways. Fix what you find and show me pictures.
```

**Check it worked:** try your live site on a real phone.

## Feature 5: fewer words

AI writes too much. We had to ask twice. Ask Claude:

```
Cut the words on the page in half. Short facts only. Write for a 12 year old.
```

**Check it worked:** read the page out loud. Bored? Cut more.

## Using pictures?

Only use pictures you are allowed to. Look for **CC0** or **CC BY**. CC BY means
you must say who made it. Ask Claude:

```
Find me 3 CC0 background pictures. Show me the page that proves the license for each one.
```

## You learned

The AI builds fast. You decide what is good.

**Ours:** [every change we made, in order](../CHANGELOG.md).

Next: [Lab 8, check that it is safe](lab-8-safety-check.md)
