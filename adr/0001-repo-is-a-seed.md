# 0001. The repo is a seed, there is no upstream sync

Status: accepted (v2, 2026-12)

## Context

The repo was originally designed as a template you clone once, yet parts of
it assumed upstream sync (`npm run update` ran `git pull`). Once installed,
the agent itself modifies the repo (learned skills, user memory, state), so
divergence is structural and unrecoverable: `git pull` can never be an option.

## Decision

- The repo is a seed: clone (or GitHub template), remove the upstream remote,
  push to the user's own private GitHub if they have one and accept.
- The ONLY update channel is `npx -y skills update -y`, which refreshes pinned
  skills and nothing else.
- Generic evolving knowledge must live in pinned upstream skills
  (`galiprandi/skills`); the repo holds identity, state and what's personal.
- No flavors, branches or variants: one seed, the agent self-adapts.
  The `remote` deployment branch was unified into core and deleted.

## Consequences

The seed is designed for day one. Everything meant to improve over time must
be upstreamed into skills (e.g. browser-automation site learnings). Anything
the agent learns about the user stays in the repo and never travels upstream.
