# 0003. Onboarding as an experience, not a form

Status: accepted (v2, 2026-12)

## Context

The original SETUP.md asked name and role before cloning, turning first run
into a form. The onboarding is the product's first impression and its main
differentiator.

## Decision

The flow (implemented in `.agents/skills/setup/SKILL.md`):

1. Environment research: free signals silently, invasive ones only with
   explicit consent, and always asking for exclusions in the same breath.
2. Guided exploration: one question per message, adaptive depth, exit
   criterion "I can name which activity to activate and why" rather than a
   fixed count. Rescue rule: after two thin answers, propose instead of asking.
3. The proposal: the cycle ends with a concrete proposal, not a question.
4. Naming AFTER the exploration, as an attachment moment, inspired by what
   the conversation revealed.
5. Access requests just-in-time, each with the evidence in hand.
6. First activity activation, then the breaking point: "I have what I need,
   give me work or activate another one". No ceremony; onboarding fades as
   placeholders get filled.

## Consequences

Onboarding never formally ends: it is continuous and resumable. Explicit
user requests already are consent, but scope gets confirmed before diving in.
