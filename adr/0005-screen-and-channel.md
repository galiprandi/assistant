# 0005. Screen and channel as three distinct facts

Status: accepted (v2, 2026-12)

## Context

Agents routinely forgot their environment: assumed a screen existed in
headless containers, or formatted for desktop when the user read on a phone.

## Decision

Three distinct facts, never assumed:

1. The machine's screen (static, in Agent State): visible display or headless
   container. A display can exist with nobody watching it.
2. The user's habitual channel (semi-static): drives default format.
3. The channel of the current message (dynamic, per message): overrides
   everything. A message arriving via bridge means the user is NOT in front
   of the screen, even if one exists.

The operative question is never "does a screen exist" but "can the user see
it NOW?". Format follows the same rule: mobile means concise plain text, no
tables. Voice preference is inferred from behavior (if the user sends audios)
and confirmed once, not asked upfront.

## Consequences

Auth method per flow derives from this model: remote flows first when the
user can't see the screen (WhatsApp phone-linking codes, Telegram login
codes), on-screen flows when they're verifiably present, remote-desktop as
last resort for steps only a human hand can do.
