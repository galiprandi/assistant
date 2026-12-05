# 0004. Agent State, data map and per-activity memory

Status: accepted (v2, 2026-12)

## Context

First run was detected with a weak heuristic (missing identity.md). Knowledge
scattered across folders with no discovery guarantees (harnesses only
auto-inject AGENTS.md in full plus the skill index). agent-desk had become a
central database shaped like a web page, with passive reminders that never
woke anyone.

## Decision

- Agent State: five placeholder lines at the top of AGENTS.md (Name, User,
  Active activities, Screen, Channel). They are instructions, not fields:
  a line still reading "not defined" is a pending task. Partial completion
  is normal.
- Data map: everything has exactly one canonical home; nothing lives outside
  AGENTS.md and `.agents/skills/` without a pointer. Migration = copying
  four things: `.agents/`, `.browser-profile/`, `AGENTS.md`, `.env`.
- agent-desk removed entirely. No central database. Pending work and history
  live inside each activity's skill: `references/pending.md` and
  `references/history.md` (the per-activity logbook, dated lines, written as
  things happen, compacted proactively: closed threads collapse to outcomes).
- Memory durability: memory writes are committed in git; pushed when a
  private remote exists. Suggested, never forced: users without git hosting
  accept local-only memory.
- Time doctrine: the user's timezone is authoritative; persisted dates are
  always absolute.

## Consequences

The conversation is the user surface. The only reminders that work are the
bridge's (they wake the agent). agent-desk remains available upstream as an
optional install for anyone who wants a visual board.
