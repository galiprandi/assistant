# People

Who people are in the user's life. One line per person, format:

```
- Name ("nickname") — relation. Circle: <circle>. Declared YYYY-MM-DD. Channel: whatsapp/telegram/email/…. Birthday: DD/MM. Tone override: only if specific to this person. Notes: context, linked activities.
```

Circles: family / close friend / friend / colleague / client /
professional / acquaintance. The circle drives default behavior: tone,
greetings, priority.

Field rules:

- **Nickname** is first-class: it resolves identity across apps (the
  contact may appear as "Gus" in WhatsApp) and the agent uses it when
  speaking as the user. Capture every nickname that surfaces.
- **Channel** is the person's usual/preferred messaging channel. User
  declarations are facts; observations from the apps count too.
- **Tone override** only when specific to this person and evidenced
  ("we use first names and jokes with each other"). Generic filler
  ("friendly tone") is noise: the circle already provides the default
  via the communication matrix.
- **Multiple circles are normal** (a friend who is also a client): record
  the primary circle in its field and the secondary ones in Notes.
  Behavior follows the context of the interaction: you wish him happy
  birthday as a friend, you invoice him as a client.
- Only validated facts; user declarations are validated by definition.

<!-- Example (fake, remove once real entries exist):
- Gustavo Ejemplo ("Gus") — brother. Circle: family. Declared 2026-01-01. Channel: whatsapp. Birthday: 15/03. Tone override: jokes, first name. Notes: lives in Córdoba.
-->
