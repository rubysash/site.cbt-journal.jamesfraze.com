# Lab 2: meet the old program

**Goal:** copy the Python program and learn what it does.
**Needs:** Lab 1.

## 1. Copy it

Type these, one at a time:

```
git clone https://github.com/rubysash/EncryptedJournal.git my-journal
```

```
cd my-journal
```

```
git remote remove origin
```

The last one unhooks your copy from the original. It prints nothing. That is
right.

**See the folder:** type `explorer .` on Windows, or `open .` on a Mac. Open
`.md` and `.json` files with Notepad or TextEdit.

## 2. Start Claude in that folder

```
claude
```

Say yes when it asks if you trust the folder. **Always start Claude in this
folder.** Next time, open a terminal, type `cd my-journal`, then `claude`.

## 3. Ask what it does

Ask Claude:

```
Read journal.py. Do not change anything. Tell me, in words a 12 year old knows:
1. What does this program do?
2. What boxes does the person fill in?
3. How does it lock the file?
4. What bugs do you see? Show me the line for each one.
```

## 4. Check it worked

- Look at `journal3.png` in the folder. Do the boxes match the answer?
- Pick one bug. Ask: "Show me that line and explain it."

## 5. Make a test file

You will use this later to prove the new app opens old files. Ask Claude:

```
Use the encrypt code in journal.py to make one locked file, tests/old-entry.json. Use made-up writing and the key "test key 12345". Ask me before you install anything. Put any Python add-ons in a temporary folder outside this one. Make sure git ignores __pycache__.
```

**Check it worked:** open `tests/old-entry.json`. You see four labels,
like `salt`, and scrambled letters. That is the point.

## You learned

Ask the AI to explain before you ask it to change. "Show me the line" keeps it
honest.

## What we found

- The Ideas button could crash, and never showed the first quote.
- After three wrong keys, the program closed and lost your writing.

Next: [Lab 3, make a plan](lab-3-make-a-plan.md)
