# 0006. Credentials management and security perimeter

Status: accepted (v2, 2026-12)

## Context

Users paste passwords in chat. The v1 doctrine ("never ask for passwords")
fought reality instead of managing it, and contradicted any credential reuse.

## Decision

- Accept what users share and manage it safely: `.env` at repo root,
  gitignored from the seed, created on first use with chmod 600,
  `CRED_<SITE>_USER/PASS` convention.
- Never print values. Credentials are used by shell indirection so the secret
  never enters the agent's context or output.
- Only validated credentials are persisted: use first, save after success.
  The user shares each password once; it is reused forever.
- Login preference order: Chrome password manager in `.browser-profile/`,
  then validated `.env` credential, then ask the user.
- Security perimeter: all web automation goes through the repo's own
  browser wrapper with `.browser-profile/`; never external browser tools.
  Exception: the Google suite prefers google-workspace-cli once set up.
- Never solve captchas programmatically; banking and high-risk sites prefer
  handing the screen to the user.

## Consequences

Two sanctioned credential stores (browser profile primary, .env shared),
each with clear rules. The repo being private is a security requirement,
validated during setup.
