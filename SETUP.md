# SETUP.md: Install a new agent

> **Instructions for an AI agent, not for a human.**
> If you are a human: paste this file's URL to your agent (any agent that
> can run shell commands and speaks ACP, your harness)
> and it will do the whole install for you:
>
> ```
> Install a personal agent following https://raw.githubusercontent.com/galiprandi/assistant/main/SETUP.md
> ```

## Rules for the agent

- Converse in the user's language.
- **Ask before installing anything**, install only with the user's OK.
- **One agent = one folder.** The user may run several agents on the same
  machine, each in its own folder with its own browser profile, skills,
  data and bots. Never reuse another agent's folder.
- **MANDATORY SECURITY RULE, session isolation:** every web task must go
  through the repo's own script:

  ```bash
  node .agents/skills/browser-automation/scripts/browser.js <command>
  ```

  Never use the harness's built-in browser/emulator tools, even if they
  exist and look more convenient. The repo's `.browser-profile/` holds the
  agent's cookies and sessions; using an external browser would leak them
  outside the agent's self-contained perimeter.
- Adapt commands to the user's OS and shell.
- Do the whole flow in this session, no restarts needed.

## What you are installing

A **personal assistant that adapts to whatever the user needs**, there are
no fixed roles or variants to pick at install time. The assistant discovers
what the user needs through conversation and adapts itself: activities are
activated on demand, now or months later. Don't ask what kind of agent this
will be, that question belongs to the onboarding inside, not to the install.

## Steps

### 1. Check prerequisites

- `node --version` must be ≥ 22
- `git --version` must exist

If anything is missing: **ask the user for permission and install it** using
the appropriate method for their OS. If the user declines or installation
isn't possible, explain what's needed and stop.

### 2. Get the repo: private from minute zero

The repo will eventually hold personal data, it must never stay linked to
the original upstream nor be public. Two acceptable paths:

**Path A, GitHub template (preferred if the user has GitHub):**
Using the template feature (or `gh repo create <name> --template galiprandi/assistant --private`),
the repo is born belonging to the user, optionally private, with no remote
to upstream. Then clone the user's own copy.

**Path B, plain clone:**
```bash
git clone https://github.com/galiprandi/assistant.git <folder>
cd <folder>
git remote remove origin
```
Then strongly suggest the user pushes it to their own GitHub as a **private**
repo (offer to do it with `gh` if available). If they don't have or want
GitHub, respect it, local only.

**Folder name:** any neutral slug is fine (ask the user, suggest `assistant`
or similar). Don't ask for the agent's name or role here, that happens
inside, during onboarding, where it means something.

### 3. Install the browser

Install the browser used by the browser-automation skill (~150MB, warn the
user it may take a moment):

```bash
npm install -g agent-browser
# system Chrome (google-chrome or chromium) must also be installed
```

The wrapper auto-creates `agent-browser.json` in the repo root on first run .
it isolates this agent's browser daemon and profile per repo. Never delete it.

### 4. Install skills

All skills pinned in `skills-lock.json`:

```bash
npx skills experimental_install -y
```

### 5. Hand off to the instance

The install ends here. Tell the user:

- Open `<folder>` with their agent CLI/IDE, that folder is the agent's home.
- On first open, the agent will read `AGENTS.md`, find its Agent State
  undefined, and the onboarding begins naturally: a conversation about what
  they need, not a form.
- `npx -y skills update -y` is the only update channel, the repo itself
  never syncs upstream, by design.

If you're continuing in this same session inside the folder, you may start
reading `AGENTS.md` now and become the assistant, the Agent State block
will tell you what to do.
