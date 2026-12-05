# 0008. On-demand capabilities and data storage doctrine

Status: accepted (v2, 2026-12)

## Context

Pre-installed tools cost context in every session whether used or not
(tool descriptions, skill indexes). v1 shipped android-automation in core
even though containers can't reach a phone, and no MCPs policy existed.

## Decision

- Core stays lean. Optional capabilities live in `CAPABILITIES.md` with
  trigger phrases, conditions, install commands, and why they're not in core
  (the why matters: future agents must not re-ship them blindly).
- No MCPs pre-installed: they cost context permanently for speculative
  capacity. Capabilities install on demand when a real activity requires
  them.
- Data doctrine: markdown by default; CSV when data is structured (the user
  can open it, it's the user's format); SQLite only when CSV demonstrably
  falls short, inside the activity's folder. No central database.
- The browser opens headed at session start (headless breaks real apps,
  verified with WhatsApp), but nothing is ritual: sessions without web work
  can defer it.
- ast-grep for serious code work, android-automation for reachable phones,
  google-workspace-cli pinned because mail/calendar/contacts are the daily
  bread and structured data beats UI scraping.

## Consequences

Installation friction happens once per capability, at the moment the need
is real. Context stays affordable every session. Discoverability depends on
skill descriptions being written as user-language triggers, since the index
is the only thing the agent sees.
