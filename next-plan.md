# CBT Journal: an encrypted thought journal that runs in the browser, offline
Stage: building
Priority: 3

The app is live at cbt-journal.jamesfraze.com with 51 themes and the counselor's two questions. The GitHub repo is public.

## 1.0.0 The Python journal works in a browser
A person downloads one file, runs it offline, and saves and opens encrypted JSON entries.

### 1.1.0 Port the app
The spec, the app, the one-file download and the tests. Design: `docs/ref-spec.md`.

Hurdle: none
- [x] Claude: 1.1.1 write the project spec
- [x] Claude: 1.1.2 build the app with files that work both ways with journal.py
- [x] Claude: 1.1.3 build the one-file download and check it in Chrome, Edge, Firefox and WebKit

## 2.0.0 Live at cbt-journal.jamesfraze.com
The app is on GitHub and served by a Cloudflare Worker, like site.workerboost.

### 2.1.0 Put it online
The GitHub repo, the Worker built from main, the domain, and a live check.

Hurdle: none
- [x] Me: 2.1.1 say go for the GitHub repo and the public site (James, 2026-12-23); the source link in 3.1.4 needs the repo public
- [x] Me: 2.1.2 check the quotes: closed, they stay as they are (James, 2026-12-23)
- [x] Claude: 2.1.3 create the repo, push, connect the Worker and check every page live (after 2.1.1) (main)

## 3.0.0 The journal feels personal and teaches feelings
People pick a look they like, and the form asks the counselor's two questions.

### 3.1.0 Themes, new questions and the source link
50 themes in a drop-down, about 30 of them with a picture background, the choice kept in one cookie, two new questions, and a link to the source. Design: `docs/ref-spec.md`, "Themes".

Hurdle: none
- [x] Claude: 3.1.1 add the body-signs and friend questions to the form, the file and the tests
- [x] Claude: 3.1.2 make the backgrounds: own SVG scenes, some moving, and CC0 or CC pictures with their credits
- [x] Claude: 3.1.3 add the 50 themes, the drop-down, the cookie and its notice (after 3.1.2)
- [x] Claude: 3.1.4 make the repo public and link to its source download (after 3.1.3) (main)
- [x] Claude: 3.1.5 check contrast, the download file and the live site (after 3.1.4) (main)
- [x] Claude: 3.1.7 add a Graffiti theme with made-up tags, group the plain themes, and stop Cloudflare adding its analytics script (main)
- [ ] Me: 3.1.6 have the counselor read the list of body signs and the feelings each may point to

### 3.2.0 More art in the themes
Scenes for the themes whose names promise one, and kittens at play instead of the photo the form covered (James, 2026-12-23).

Hurdle: none
- [x] Claude: 3.2.1 draw a bookshelf, pastel clouds, mint, peaches and lilac, and keep Just colors for the four plain themes
- [x] Claude: 3.2.2 draw a room of kittens playing, with moving tails and paws
- [x] Claude: 3.2.3 check the download file and the live site (after 3.2.1, 3.2.2) (main)

### 3.3.0 A version people can see
The version shows on the site, in the downloaded copy and in its file name (James, 2026-12-23).

Hurdle: none
- [x] Claude: 3.3.1 show the version in all three places, with a test that they match

### 3.4.0 Nothing typed is left behind
Someone else at the same computer cannot get the writing back from the browser (James, 2026-12-23).

Hurdle: none
- [x] Claude: 3.4.1 test what Chrome, Edge and Firefox keep on disk and behind the Back button
- [x] Claude: 3.4.2 clear the form and key on leaving, and explain what the page cannot control

### 3.5.0 People can check it themselves
The README, the page and the download explain the journal and its precautions, and the encryption is reviewed (James, 2026-12-23).

Hurdle: none
- [x] Claude: 3.5.1 review the encryption library and how it is used, and fix what falls short
- [x] Claude: 3.5.2 explain the purpose, precautions, limits and checks in the README, the page and the download

### 3.6.0 Keys that are strong and easy to remember
New entries need 12 characters, and the page suggests a sentence (James, 2026-12-23).

Hurdle: none
- [x] Claude: 3.6.1 raise the minimum to 12, suggest a sentence, and refuse the example itself

### 3.7.0 One block at the end of the page
The picture credits looked odd in a block by themselves (James, 2026-12-23).

Hurdle: none
- [x] Claude: 3.7.1 move the credits, source link and license into the About block

### 3.8.0 Comfortable on a phone
Checked at six phone and tablet sizes (James, 2026-12-23).

Hurdle: none
- [x] Claude: 3.8.1 keep the save message on screen and the buttons on one row

### 3.9.0 Share a theme
A link opens the journal in a chosen theme (James, 2026-12-23).

Hurdle: none
- [x] Claude: 3.9.1 read the theme from the address, keep the address current, and add a copy button

### 3.10.0 A short top
One sentence, the theme menu and the version (James, 2026-12-23).

Hurdle: none
- [x] Claude: 3.10.1 move the rest of the top into the About block

### 3.11.0 Fewer words
Short facts on the page, in the messages and in the README (James, 2026-12-23).

Hurdle: none
- [x] Claude: 3.11.1 cut the wording everywhere

### 3.12.0 Emotional links only
The body signs carry no medical warning (James, 2026-12-23).

Hurdle: none
- [x] Claude: 3.12.1 remove the chest pain warning

## 4.0.0 A beginner can build it too
Someone new to code and AI can follow what we did, step by step.

### 4.1.0 The labs
Nine short labs in `docs/learn/`, in the shape of site.rpg.malchias.com's (James, 2026-12-24).

Hurdle: none
- [x] Claude: 4.1.1 write the labs, with every command and prompt
- [x] Claude: 4.1.2 have a fresh agent follow labs 2 to 6 and part of 7, and fix what trips it
- [ ] Me: 4.1.3 try labs 1, 5 and 6 with a real beginner, since they need real accounts
