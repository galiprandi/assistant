# assistant

A **personal AI assistant that adapts to whatever you need**. Bring your own agent (anything that speaks [ACP](https://agentclientprotocol.com/) and can run shell commands), this repo is its home. It starts as a blank but curious assistant and shapes itself around your life: finding a job, running your business, keeping up with friends, training, whatever you bring to it, now or months later.

Powered by your agent + [acp-connector](https://github.com/galiprandi/acp-connector) (optional Telegram/Discord bridge) + [agent-browser](https://github.com/vercel-labs/agent-browser) (browser automation).

## Create your assistant

You need an agent that can run shell commands and speaks ACP. That's the only requirement, the agent does the install.

**Paste this to your agent:**

```
Install a personal assistant following https://raw.githubusercontent.com/galiprandi/assistant/main/SETUP.md
```

The agent will:

1. Verify Node ≥22 and git (and install them with your permission if missing)
2. Get the repo as **your private copy**, via GitHub template (born private, no link to upstream) or clone + remove the original remote, then suggest pushing to your GitHub as private
3. Install the browser and the pinned skills
4. Hand off, the rest happens inside

Then you open the folder with your agent, and the assistant wakes up: it reads its state, sees everything is undefined, and starts a conversation, not a form. It asks what you need it for, researches what it can, proposes how to help, and you name it.

> Each assistant is just a folder. Create as many as you want, separate browser, separate bots, separate data. No collision.

## How it works

- **Activities**, anything you need is an "activity": your job search, your pizzeria, your clients. Activating one means the agent researches your own apps first, then how it's done well in the world, then validates with a few questions, never a 20-question form. Activities accumulate; new ones activate any time, even mid-conversation.
- **It learns how to talk**, to you, to your clients, to your friends, and as you. Every correction you make is remembered, dated, per audience.
- **Voice or text**, if you send voice messages, it adapts (via the Telegram/Discord bridge).
- **Your data stays yours**, everything runs locally in the folder. Sessions in `.browser-profile/`, credentials in `.env`, all gitignored.

## What you get

- **Agent-agnostic**, works with any ACP-compatible agent; the repo is the identity, the agent is replaceable
- **Telegram/Discord control (optional)**, chat from your phone, text or voice, via [acp-connector](https://github.com/galiprandi/acp-connector)
- **Browser automation**, the agent operates a real Chromium browser (Gmail, WhatsApp, LinkedIn, and more)
- **Self-organizing memory**, everything the assistant learns lives in self-contained skills: activities, preferences, pending work, history
- **Runs anywhere**, your own machine with a screen, or a remote container (Docker, Coolify): the agent detects its environment and adapts how it handles logins and confirmations
- **Portable**, migrating is copying four things: `.agents/`, `.browser-profile/`, `AGENTS.md`, `.env`

## Launch

After the initial setup, open the assistant's folder with your agent CLI/IDE:

```bash
cd assistant
your-agent        # or any other ACP-compatible CLI
```

The agent reads `AGENTS.md`, its state, its doctrine, its memory. The folder is the assistant's home; whoever runs there becomes the assistant.

## Connect to Telegram or Discord (optional)

The onboarding offers this, or just ask anytime: *"connect me to Telegram"*. The agent drives the whole flow in its own browser: you only log in, it creates the bot, captures the token and writes `acp-connector.jsonc` itself. Voice messages supported both ways.

```bash
npm run connect        # bridge in the foreground
npm run daemon         # always-on via pm2 (survives reboots)
```

## Commands

```
npm run connect        Bridge to Telegram/Discord via acp-connector
npm run daemon         Run the bridge always-on via pm2
npm run update         Update pinned skills (npx skills update -y)
```

**There is no upstream sync.** Once installed, the repo is yours and diverges by design, your assistant rewrites itself as it learns. The only update channel is the skills system: `npm run update` refreshes the pinned upstream skills (browser-automation and friends) without touching anything your assistant learned or wrote.

## Optional capabilities

Core stays lean. Capabilities like Android phone control aren't shipped, they're listed in `CAPABILITIES.md` with their triggers and install commands, and the agent installs them when you actually ask for them.

## Data and privacy

- The repo is **private from minute zero**, template or clone + private push, never linked to upstream
- **`.browser-profile/`**, browser sessions, gitignored
- **`.env`**, validated credentials you share with the agent, gitignored, never printed
- **`acp-connector.jsonc`**, bot tokens, gitignored
- **No backend, no telemetry**, everything is local or static

## Requirements

- **An agent that can run shell commands and speaks ACP**, e.g. [Devin](https://devin.ai), [Claude Code](https://claude.com/product/claude-code), [OpenCode](https://opencode.ai), Codex, Gemini CLI
- Node.js 22+ and git, the agent checks (and installs with your permission) during setup
- Optional: Telegram or Discord account if you want phone control

## Repo structure

```
assistant/
├── AGENTS.md               # Agent state + doctrine + memory (the heart)
├── SETUP.md                # Agent-facing install instructions
├── CAPABILITIES.md         # Optional on-demand capabilities
├── package.json            # npm scripts: connect, daemon, update
├── skills-lock.json        # Pinned upstream skills
├── agent-browser.json      # Browser contract (auto-created)
├── .env                    # Validated credentials (gitignored)
├── .browser-profile/       # Browser sessions (gitignored)
├── documents/              # Things the agent produces for you
└── .agents/skills/         # ALL knowledge: pinned skills + learned skills
                            # + activity skills, each self-contained
```

## License

MIT
