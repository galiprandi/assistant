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
