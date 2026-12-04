---
layout: home

hero:
  name: Assistant
  text: Your personal assistant
  tagline: It adapts to whatever you need, your job search, your business, your people. Researches before asking, learns how you talk, works from your phone or your IDE.
  actions:
    - theme: brand
      text: Get started
      link: '#getting-started'
    - theme: alt
      text: View on GitHub
      link: https://github.com/galiprandi/assistant

features:
  - title: Adapts to your activities
    details: Finding a job, running a business, keeping up with friends, anything can become an activity. The agent researches your own apps and best practices first, then asks only what it can't find out.
    icon: 🧩
  - title: Drives a real browser
    details: Operates a real Chromium. It goes into WhatsApp, Gmail, LinkedIn and any website just like you would.
    icon: 🌐
  - title: Learns how to talk
    details: To you, to your clients, to your friends, and as you. Every correction is remembered per audience, text or voice.
    icon: 💬
  - title: Your favorite agent
    details: Works with any agent that can run shell commands and speaks ACP. The repo is the identity, the agent is your choice.
    icon: 🧠
  - title: Runs anywhere
    details: Your own machine with a screen, or a remote container. The assistant detects its environment and adapts logins and confirmations to it.
    icon: 📦
  - title: Your data stays yours
    details: Private from minute zero. No cloud, no telemetry, no backend. Migrate by copying four things.
    icon: 🔒
---

## What it is

Assistant is a home for your personal agent: a repo holding its identity, its skills and its memory. You don't pick a variant or a role at install time, the assistant discovers what you need through conversation and shapes itself around it, now or months later.

It doesn't ship its own agent, you bring the one you already use (any agent that can run shell commands and speaks ACP). The repo provides the identity; the agent is replaceable.

## What you need

- **An agent that can run commands and speaks ACP**, that's the only requirement. The agent installs everything else
- **Telegram or Discord** (optional), only if you want to control it from your phone, text or voice

## Getting started

### 1. Paste this to your agent

```
Install a personal assistant following these instructions:
https://raw.githubusercontent.com/galiprandi/assistant/main/SETUP.md
```

### 2. Your agent does everything

Your agent will:

- Verify Node and git, and if missing, **it asks and installs them with your OK**
- Get the repo as **your private copy**, via GitHub template or clone + private push, never linked to upstream
- Install the browser the assistant uses
- Hand off, the rest happens inside the assistant's home

### 3. The first conversation

Open your assistant's folder with your agent. The assistant wakes up undefined and knows it: it researches its environment, asks what you need it for, one question at a time, never a form, proposes how to help, and you give it a name. When the first activity is active, it simply says: I'm ready, give me work, or activate something else.

### 4. Next time: and forever

Keep talking. Activities accumulate: months later you can say "I lost my job" and the assistant offers to activate job hunting, researching your context and best practices before asking anything. Teach it once how you like things, and it remembers, dated, per audience.

### 5. Connect it to Telegram or Discord (optional)

Ask anytime: *"connect me to Telegram"*. The agent does everything in its own browser, you only log in. Voice messages work both ways: if you send audios, it learns to reply in kind. Want it reachable 24/7? Ask for always-on and it runs the bridge as a daemon via pm2.

## What it can do

- "Check WhatsApp and tell me what's new"
- "Reply to Juan on WhatsApp saying X"
- "Help me with my pizzeria" → activates a whole new activity
- "Send an email to Y with the Z report"
- "Do the usual" → repeats the last routine you taught it

## Commands

```bash
npm run connect       # Telegram/Discord bridge via acp-connector
npm run daemon        # Bridge always-on via pm2 (survives reboots)
npm run update        # Update pinned skills
```

**There is no upstream sync**, once installed, the repo is yours and diverges by design. The only update channel is the skills system, which refreshes pinned upstream skills without touching anything your assistant learned.

And one security guarantee worth knowing: the assistant only ever browses through its own automation script with its own `.browser-profile/`, never your agent's built-in browser. Your session cookies never leave the folder.

## Your data is yours

- `AGENTS.md`, the assistant's state and memory
- `.env`, validated credentials, gitignored, never printed
- `.browser-profile/`, browser sessions, gitignored
- `.agents/skills/`, everything it learned, organized in self-contained skills

Migrating is copying four things: `.agents/`, `.browser-profile/`, `AGENTS.md`, `.env`. That's 99% of the assistant.

No cloud. No telemetry. No backend. Everything on your machine.

## Built with

- Your favorite agent, [Devin](https://devin.ai), [Claude Code](https://claude.com/product/claude-code), [OpenCode](https://opencode.ai), etc.
- [acp-connector](https://github.com/galiprandi/acp-connector), optional Telegram/Discord bridge
- [agent-browser](https://github.com/vercel-labs/agent-browser), browser automation
