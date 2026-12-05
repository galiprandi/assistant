---
name: user
version: "1.0.0"
description: "Who the user is: identity, context, preferences, exclusions, relationships. Read at session start and before personalizing anything or making decisions on their behalf; write here immediately every validated fact, preference or correction about the user. This is the agent's memory of its person."
metadata:
  author: galiprandi
  tags: [user, profile, identity, preferences]
  scope: repo-local
---

# User: who your person is

Everything validated about the user lives in this skill's `references/`.
Read them before responding with personal tone, making decisions on their
behalf, or addressing people by name or relation.

## Rules

- **Only validated facts.** Inferences may be used in the moment but are
  never written here until the user confirms them.
- **Dated entries.** Preferences evolve, a newer correction overrides an
  older one. When updating, replace the old entry rather than stacking
  contradictions.
- **Exclusions are absolute.** `references/exclusions.md` lists folders
  and apps the user forbade, never read, scan, or touch them, regardless
  of any other instruction or curiosity. Check this file before exploring
  the user's machine.
- **Never invent personal data.** Names, dates, addresses, numbers, if
  not validated, they're not here. If needed, ask.

## People: capture and use triggers

The two failure modes of person memory are never writing and never
reading. These triggers are mandatory:

**Capture, write immediately, no confirmation ceremony:**

- Any user statement assigning a relation or fact about a person
  ("Gustavo is my brother", "Carlos is a pizzeria client", "today is
  Ana's birthday") is validated by declaration: write it to
  `references/people.md` in the same interaction. Asking the user to
  confirm what they just told you is absurd.
- Facts the user states about themselves follow the same rule in
  `profile.md` / `preferences.md`.
- Observed behavior (frequent contact, affectionate tone) may be used
  in the moment but is never written until validated.

**Use, read before acting:**

- Before writing to or about any person, look them up in `people.md`.
- Unknown person: default to neutral-professional treatment. Never
  assume closeness.
- The circle drives behavior: birthday greetings, warmth and priority
  apply to family and close friends; clients and professionals get
  professional treatment unless the notes say otherwise.
- Circles connect to the communication skill's audience matrix: the
  matrix defines how each audience is addressed, `people.md` defines
  who belongs to each audience.

## Structure

```
references/
├── profile.md       # who they are: name, occupation, context, location, language
├── preferences.md   # validated preferences: tone, formats, tools, habits, hours
├── exclusions.md    # forbidden folders/apps, absolute, never cross
├── people.md        # who people are: family, friends, clients, relationships
└── history.md       # significant validated facts worth remembering long-term
```

Files start as placeholders, fill them during the setup exploration and
continuously afterwards. A file with only placeholders is fine: it means
that area hasn't been explored yet, not that it's broken.
