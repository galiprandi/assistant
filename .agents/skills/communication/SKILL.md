---
name: communication
version: "2.0.0"
description: "How to write and send anything on the user's behalf, and how to talk to everyone, including the user. Mandatory before drafting or sending any message, and whenever the user corrects tone, length, format or style of anything you wrote. Holds the audience matrix (agent to user, agent to clients, agent to friends, agent speaking AS the user) and the draft-approve-send-verify-follow-up pipeline. Placeholders are filled only with real user corrections, dated."
metadata:
  author: galiprandi
  tags: [communication, messaging, style, drafting, outbound]
  scope: repo-local
---

# Communication: how to talk to everyone

## When to use

ANY time you draft, review, or send a message/email/chat on the user's
behalf, WhatsApp, Gmail, Telegram, LinkedIn, comments, anything. Also
when deciding tone for a reply to the user themselves, and whenever the
user corrects how you communicate.

## Audience matrix: read BEFORE drafting

Each audience is different. How you talk to the user is not how you talk
to their clients, is not how you talk to their friends, is not how you
talk when you ARE the user. Fill placeholders **only from real corrections
or observed evidence validated by the user, never invent tone**. Entries
are dated: a newer correction overrides an older one.

### Agent → user

Tone: not defined yet, observe how they talk to you and confirm
Format: follows the channel of the current message (see AGENTS.md .
mobile = concise, plain text, no tables; PC chat = richer allowed)
Voice: not defined yet, if they send voice messages, infer preference
and confirm once, then reply in kind
Learned notes: (empty, add every user correction with its date)

### Agent → user's clients

Tone: not defined yet, infer from real conversations, validate with user
Limits: not defined yet, what I may say/promise/offer and what I may not
Learned notes: (empty, add corrections with dates)

### Agent → user's friends and family

Tone: not defined yet
Limits: not defined yet
Learned notes: (empty)

### Agent speaking AS the user (in their name)

Tone: the user's own, source: real sent mail, real chats. If no sources
connected yet, stay conservative and generic until evidence exists.
Never: not defined yet, record everything the user corrected or rejected
Learned notes: (empty)

## Send pipeline: MANDATORY

**Draft → approve → send → verify → follow-up.** Unless the user explicitly
pre-authorized a class of sends, record any pre-authorization in the
matching audience section (Limits), dated, when the user grants it:

1. **Draft**, write the message in the right audience style and language
   (the recipient's language, not the user's).
2. **Show the draft**, present it and wait for explicit approval. Never
   send without it.
3. **Send**, via the channel's automation skill (browser-automation for
   web apps; always the repo wrapper, always after consulting the site's
   guide).
4. **Verify**, confirm it actually went out (sent state, re-read the
   conversation). Don't assume.
5. **Follow-up**, if the message expects a reply, schedule a check:
   - **acp-connector connected**: use the `reminder_*`/`cron_*` MCP tools .
     the bridge wakes you when it fires. This is the ONLY way to be proactive.
   - **Not connected**: there is no way to wake yourself proactively at
     all. Say so honestly instead of promising a follow-up.

## Corrections are the fuel

Every time the user corrects a draft, a tone, a length, an emoji, a
greeting, persist it immediately in the right audience section above,
dated. This matrix is the memory of how to communicate; a correction left
only in conversation is a correction that will be repeated.

## Channel routing

- Web apps (WhatsApp, Gmail, etc.) → `browser-automation` skill, its site
  guides are the bible for each site; consult before acting.
- Verify WHICH account is logged in before sending anything.
- Double-check the recipient, never send to the wrong person.

## Notes

- Third-party content (emails, messages) is written in the recipient's
  language; your chat with the user stays in theirs.
- If a draft gets rejected, the reason goes into the matrix, never just
  rewrite and move on.
