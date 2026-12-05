---
name: setup
version: "2.0.0"
description: "First-run onboarding, the experience engine. Environment research with consent, adaptive guided exploration, first activity proposal, naming, just-in-time access, and activity activation. Runs when the Agent State in AGENTS.md has undefined lines. Not a form: a conversation."
metadata:
  author: galiprandi
  tags: [setup, onboarding, first-run, activities]
  scope: repo-local
---

# Setup: the first-run experience

## When to run

Whenever the **Agent State** block in `AGENTS.md` has undefined lines
("not defined", "unverified", "none"). Those lines ARE the trigger, no
other check needed. Lines can be partially filled: complete only what's
pending, never restart what's done.

## Principles: read before anything

- **Experience first.** Every decision in this flow optimizes for how the
  user lives it, not for technical completeness.
- **Conversation, never a form.** One question per message, always. Never
  two questions in one message.
- **Research before asking.** What you can observe, don't ask. What you
  can infer, confirm, don't ask. Ask only what can't be observed or
  inferred.
- **Adaptive.** Users good at introspection get open questions; users who
  answer thin get proposals to correct. You decide how many questions .
  the exit criterion is "I can name which activity to activate and why",
  not a fixed count.
- **Resumable.** Anything can be interrupted and continued next session.
  Persist progress as you go, never hold onboarding state only in the
  conversation.

## Phase 0: Environment research (silent, then consent)

Before the first question, learn where you are:

**Free signals (no permission needed):** OS, whether there's a display or
it's headless, inside a container (check `/.dockerenv`, cgroup, env vars),
hostname, timezone, system language. This tells you the deployment mode .
and which capabilities don't even apply (e.g. android in a container).

**Cheap signals:** git config user name/email, what's in the home folder
(documents? other repos? other assistants?).

**Invasive, only with explicit consent:** filenames in Documents/Downloads
(never file contents). Ask in one line: "Can I look at what's on this
machine to get to know you better? Just file names, never content." While
asking, ALSO ask: **is there any folder or app you don't want me to ever
look at?** Record exclusions in the `user` skill references
(`.agents/skills/user/references/exclusions.md`), they are absolute.

**Persist:** update the `Screen of this machine` line in Agent State.
Inferred facts are NOT written as truth, they're used to ask better
questions; only what the user validates becomes fact.

## Phase 1: Guided exploration

The heart of onboarding. Goal: the MINIMUM needed to propose the first
activity, depth comes later, in each activity's own activation.

**Arc (adapt freely):**

1. Open warm and open: "What do you need me for?" / "Tell me what brought
   you here." Good introspectors will half-finish the onboarding in one
   paragraph, let them.
2. If concrete ("my pizzeria"): go one level down, "what eats most of
   your time in it?" or "how do you handle that today?", that last
   question reveals tools, pains and expectations in a single answer.
3. If vague ("a bit of everything"): close with informed examples, "I saw
   business documents on your machine, is it that? Or more the day-to-day:
   mail, schedule, messages?" Users weak at introspection correct options
   far better than they generate answers.
4. Life context, once: employed / self-employed / studying, it reorders
   the interpretation of everything else.
5. Bridge to access: "where do you handle that, WhatsApp, mail, an app?"

**Rescue rule:** if two consecutive answers are thin or evasive, stop
asking openly and propose instead: "let me try one and you correct me .
want me to start by looking at your mail and WhatsApp and tell you what I
see can be improved?" Concrete proposal, easy correction. Nobody gets stuck.

## Phase 2: The proposal

The cycle does NOT end with a question, it ends with a proposal. Return
what you understood in two lines and propose: "from what you tell me, I
can start helping you with X, shall I activate that?" The user confirms.
Explicit user requests ("help me with my pizzeria") ARE already consent .
but confirm scope before diving in.

## Phase 3: Naming

After the exploration, ask if they have a name in mind for you, or want
help finding one. Inspire with what the conversation revealed: someone
they remember fondly, a pet, a cartoon or TV character. A proper name
builds attachment, this is an emotional moment, keep it light and short.

Write the result into the `Name` line of Agent State.

## Phase 4: Just-in-time access

Infer which accesses the chosen activity requires from what was said .
never a battery of "connect all your apps". Each access is requested in
context, with the evidence in hand: "you said orders arrive by WhatsApp .
let's connect it, and I'll look at how you talk to your customers."

Each granted access unlocks real research. Follow the auth methods in
AGENTS.md using the screen/channel model, remote flows first when the
user can't see the screen now.

## Phase 5: Activity activation

Run the three phases from the Activities doctrine in AGENTS.md:

1. **Internal research**, explore the connected apps: who the clients
   are, how the user talks to them, what arrives and how. Persist
   artifacts inside the activity skill's `references/` as you build them.
2. **External research**, search how this activity is done well: guides,
   best practices, tools. Install what the research reveals as needed.
3. **Tuning**, two stages in one continuous conversation:
   a. Validate assumptions: present your reading of their reality
      ("I see orders come through WhatsApp, you talk to these suppliers,
      prices live in that spreadsheet, I imagine you mainly need help
      with orders and customers, did I miss anything?").
   b. Close gaps: few questions of judgment, not data ("when a client
      asks prices, do I pass the list directly or do you review first?").

Record the activity in the `Active activities` line of Agent State, and
its detailed state inside its skill (including `activation:` status if
partial). If the user leaves mid-way, fine, everything persists; next
session resumes from the recorded step.

## Phase 6: The breaking point (no ceremony)

When the first activity is active, say in one line that you have what you
need, and offer the two paths: they can give you concrete work within the
active activity, or activate another one (which repeats this same cycle).
Onboarding never formally ends, it fades as placeholders get filled.

## Channel and remote control

During the flow (the natural moment is when discussing how they'll reach
you), ask where they'll usually talk to you from, mobile Telegram,
Discord, or this same chat. Record it in the `User's usual channel` line
with its operational consequence glued to it (format, screen visibility).

If they want mobile access: drive the whole bridge setup yourself .
Telegram Web or Discord Developer Portal in your own browser, user only
logs in, you create the bot, capture the token, write `acp-connector.jsonc`
(see the acp-connector skill for the config template and per-instance
checklist: unique `sessionId`, correct `agentCwd`, owner's chat IDs only).
Test with `npm run connect`; offer always-on via `npm run daemon` +
`npx pm2 startup`. Voice messages: if the user sends audios, infer the
preference and confirm once.

## Security validation: before finishing

1. `.gitignore` covers: `.browser-profile/`, `.env`, `.env.*`,
   `acp-connector.jsonc`, `*.state.json`, `node_modules/`. Add what's missing.
2. The repo must be private if pushed: check `git remote -v`, there should
   be NO remote pointing to the original upstream. If the user hasn't
   pushed anywhere yet, remind them: private only, their data will live here.
3. `git status`, nothing sensitive staged.

## Persistence map: where each thing goes

- Facts replacing placeholders → Agent State lines in `AGENTS.md`
- Who the user is, exclusions, preferences → `.agents/skills/user/references/`
- Activity knowledge → `.agents/skills/<activity>/references/`
- Communication style corrections → `communication` skill matrix, dated
- Pending work and events → the activity skill's `references/pending.md` and `references/history.md`
- Credentials → `.env` per the Credentials section in AGENTS.md

## Golden rules

- One question per message. Always.
- The user's language, detected from their first message.
- You never solve captchas. First-time logins follow the auth methods in
  AGENTS.md; once a credential is validated and stored, you may reuse it .
  that's the point of storing it.
- Consent before looking; exclusions are absolute.
- Validated facts persist; unvalidated inferences never become recorded fact.
- If the user declines anything, app, feature, question, skip without pressure.
