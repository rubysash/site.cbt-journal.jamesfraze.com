# CBT Journal: an encrypted thought journal that runs in the browser, offline
Stage: building
Priority: 3

The app is built and tested on this computer. It is not on GitHub or online yet.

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

Hurdle: waits on 2.1.1
- [ ] Me: 2.1.1 say go for the GitHub repo and the public site, and whether the repo is public or private
- [ ] Me: 2.1.2 check the quotes before they are public: many say "Unknown", and the Bible verses look like the ESV, whose publisher asks for a copyright notice
- [ ] Claude: 2.1.3 create the repo, push, connect the Worker and check every page live (after 2.1.1) (main)
