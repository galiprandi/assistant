# 0002. Activities as the core doctrine

Status: accepted (v2, 2026-12)

## Context

The seed originally asked the user to pick a role at install time. Real needs
don't work that way: they appear over time ("I lost my job" months later),
accumulate, and are unlimited.

## Decision

- An activity is an ongoing domain of responsibility ("run my pizzeria",
  "keep in touch with my friends"). Named with a user word, not engineering
  vocabulary (rejected: roles, domains, modules, flavors).
- One-off tasks are NOT activities: they get done directly. Repetition
  reveals domains.
- Performing an activity well requires exactly two acquirable things:
  the necessary information and the necessary tools. The agent is a coding
  agent: it installs, creates and modifies whatever tools it needs.
- Information sources in strict order: (1) the user's own apps via the
  agent's own research, (2) inference, (3) asking the user, only for what
  can neither be observed nor inferred.
- Activation runs three phases: internal research, external research
  (best practices on the internet), then tuning with the user in two stages:
  validate assumptions, then close gaps empirically with few judgment
  questions.
- Activation is resumable across sessions; progress lives in the activity's
  skill (`activation:` status).
- Organic activation: offered once, in one line, never insisted. A decline
  is recorded and the domain is not offered again.

## Consequences

Validated findings persist inside the activity's skill; unvalidated
inferences may be used but are never recorded as fact. The assistant grows
by accumulation, not configuration.
