---
layout: home

hero:
  name: Assistant
  text: Your personal assistant
  tagline: It learns your life, your people and your ways. It works for you while you live.
  actions:
    - theme: brand
      text: Getting started
      link: '#getting-started'
    - theme: alt
      text: View on GitHub
      link: https://github.com/galiprandi/assistant
features:
  - title: Remembers your people
    details: '"Gustavo is my brother" is said once. Nicknames, channels, tones: it stays forever.'
    icon: 💛
  - title: Acts, not just answers
    details: Reads and drafts email, checks your WhatsApp, manages your calendar. It does things instead of explaining them.
    icon: ⚡
  - title: Asks before what matters
    details: It researches and prepares on its own, but sending, deleting or buying always goes through you.
    icon: 🛡️
  - title: Adapts to your life
    details: The pizzeria, the job search, whatever comes up. Activities start with a conversation and accumulate.
    icon: 🌱
---

## A day with your assistant

**In the morning**, you text it from your phone: "anything new?". It checks your email and WhatsApp and tells you what matters in four lines: your brother wrote, the power bill arrived, a client asked about prices.

**In the afternoon**, that client insists. Your assistant already knows who they are, how you talk to them, and what your prices are, because you taught it once, months ago. It drafts the reply and shows it to you before sending. You say "send it" and it's done.

**On the weekend** it's Gustavo's birthday. Your assistant knows, because you once said "Gustavo is my brother" and that stayed forever. It reminds you the day before and drafts the message, in the tone you two actually use.

**And one ordinary day** you tell it "I lost my job". It doesn't hand you a tutorial link: it offers to activate job hunting as a new activity, researches how it's done well, already knows your CV from your Drive, and starts working on it with you. Activities accumulate: the pizzeria, the job search, your people, and each one has its own memory.

## Getting started

### 1. You need an AI agent

It's the only technical piece, and it happens once. An agent is the program that brings your assistant to life, like a car's engine.

Already using Claude Code, Devin, Pi or OpenCode? You have one, skip to step 2.

Don't have one? There are **free** options to start: [Pi](https://pi.dev) or [OpenCode](https://opencode.ai) are free to install and can run on free models. Honesty matters: free plans have usage limits and free models are less capable than paid ones. They're enough to start and try things out, and if the assistant proves useful, then you decide whether to invest. If installing it sounds like gibberish, ask someone with a bit of technical confidence to set it up once; after that you don't need to know anything.

### 2. Paste this sentence to your agent

```
Install a personal assistant following these instructions:
https://raw.githubusercontent.com/galiprandi/assistant/main/SETUP.md
```

### 3. Talk to it. That's all.

From here on, **you touch nothing technical**. The agent installs, configures and prepares everything. All you do is talk, exactly like with a person.

## The first conversation

Your assistant wakes up knowing nothing about you, and it knows it. It doesn't hand you a form or make you configure anything: it gets to know you by talking. One question at a time. It asks what you need it for, looks at what it may see with your permission, and proposes how to start helping. At some point you give it a name, because this is not a tool, it's someone who keeps you company.

No manual. No settings. A conversation that never quite ends, because it gets to know you a little better every day.

## What it learns

- **Who is who in your life.** "Gustavo is my brother" is said once. From then on it knows Gustavo gets birthday wishes and clients get a different treatment. Nicknames, each person's channel, the tone of each relationship.
- **How you talk.** To you, to your clients, to your friends, and how to talk *as you* when writing on your behalf. Every correction is remembered, dated, forever.
- **Your activities.** The pizzeria, the job search, whatever fills your life. Each activity has its own memory: what happened, what's pending, what it learned about the domain.
- **Your habits.** Send voice notes and it learns to reply in kind. Read from your phone and it writes short and plain. It never asks you the same thing twice.

## What it never does

- **Never sends, deletes or buys anything without asking you first.** It researches, organizes and prepares drafts on its own, but anything irreversible or visible to others always goes through you.
- **Never touches what you forbid.** If you say a folder or an app is off limits, it's off limits. No exceptions.
- **Never shows your passwords.** It stores them on your own computer, uses them without displaying them, and never asks you for them again.
- **Never invents facts about you.** What it doesn't know, it asks. What it assumes without confirmation, it never records as fact.

## Your data is yours

Everything your assistant knows lives in **a folder on your computer**. There's no cloud of ours, there's no "us", it's free software. No new accounts to create, no subscription to the project, no telemetry.

Moving to a new machine means copying the folder. Turning it off means closing the program. Deleting it means deleting the folder. As simple as it sounds, because that's how it should be.

## FAQ

**Is this like ChatGPT?**
ChatGPT forgets you between conversations and can't touch your apps. Your assistant remembers everything you taught it (your people, your ways, every activity) and *acts* in your apps: reads and drafts email, checks WhatsApp, manages your calendar. It's not an oracle you ask questions: it's someone who does things for you.

**How much does it cost?**
The assistant itself is free and open source. What may cost money is the agent that powers it: there are free options to start (with limits) and paid subscriptions for the best quality. Agent and model pricing changes often, ask yours what the current options are.

**Do I need to know programming?**
No. You need to know how to talk. Everything technical is the agent's job; that's what it's for.

**What if it makes a mistake?**
For important things it asks you first. If it still gets something wrong, you correct it once ("not like that, like this") and it stays learned, dated. You'll never correct the same thing twice.

**Can I use it from my phone?**
Yes, through Telegram or Discord. You ask "connect me to Telegram" and it configures everything itself; you only log in. Voice notes work both ways.

**What if I want to turn it off or delete it?**
Turn it off and that's it. Delete the folder and nothing remains. It's yours, not ours.

## Built with

- The agent of your choice: [Pi](https://pi.dev), [Claude Code](https://claude.com/product/claude-code), [Devin](https://devin.ai), [OpenCode](https://opencode.ai)
- [acp-connector](https://github.com/galiprandi/acp-connector), the optional Telegram/Discord bridge
- [agent-browser](https://github.com/vercel-labs/agent-browser), the browser it drives for you
