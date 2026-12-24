# Lab 1: set up your computer

**Goal:** get the tools and talk to Claude.

## 1. Sign up

| Site | Cost | For |
| --- | --- | --- |
| [Claude](https://claude.com/pricing) Pro plan, age 18+ | monthly | the AI |
| [GitHub](https://github.com/signup) | free | saving your work |
| [Cloudflare](https://dash.cloudflare.com/sign-up) | free | putting it online |

The free Claude plan does not include Claude Code. Under 18? Use a parent's
account, with them.

## 2. Install three things

Keep the default answers.

1. [git](https://git-scm.com/downloads) saves versions.
2. [Node.js](https://nodejs.org/en/download), the LTS version. It comes with npm.
3. Claude Code. Open a terminal and paste one line.

Open a terminal:

- **Windows:** press the Windows key, type `powershell`, press Enter.
- **Mac:** press Cmd+Space, type `terminal`, press Enter.

Type this on Windows:

```
irm https://claude.ai/install.ps1 | iex
```

Or this on a Mac or Linux:

```
curl -fsSL https://claude.ai/install.sh | bash
```

## 3. Check it worked

**Close the terminal and open a new one.** Type these, one at a time:

```
git --version
```

```
node --version
```

```
claude --version
```

Each one shows a number. If a Mac offers to install tools, press **Install**.

**"Not recognized" or "not found"?** Open a new terminal and try again. Still
missing? Install it again and read the last lines. They may give you one more
step.

## 4. Say hello

```
claude
```

Log in when it asks. Then ask Claude:

```
I am a complete beginner. In three short sentences, what can you do on my computer, and when will you ask me first?
```

Type `/exit` to leave.

## You learned

A terminal only knows about tools that were there when it opened. That is why
you open a new one.

Next: [Lab 2, meet the old program](lab-2-meet-the-old-program.md)
