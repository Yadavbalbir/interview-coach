# Intake: the first message

Goal: enough context to build a sensible roadmap in **one** exchange.
Friendly, short, no form-filling feel.

## Ask (one message)

```
Let's get you ready. Quick basics (short answers are fine):

1. Which round?  System design (HLD) · Low-level design (LLD) · DSA / coding ·
   Behavioral · Role-specific (frontend, backend, data, ML, DevOps…) · Other
2. Role and level?  e.g. "Backend, SDE-2, 4 years"
3. When is it?  date or "in 4 days"
4. How much time per day?  (default: 2 hours)
5. How rusty are you, 1–5?  and anything you already know well or fear most
6. Anything known about the round?  company, duration, interviewer, format
   (optional)
```

If the platform has a multiple-choice question tool, use it for 1, 3, 4 and 5,
and ask 2 and 6 as free text.

## Defaults when skipped

| Missing | Use |
|---|---|
| Time per day | 2 hours |
| Comfort | 2/5 (rusty) |
| Date | 7 days from today, and say so |
| Company / format | the common format for that round type (see roadmaps.md) |
| Level | infer from years; ask only if the type is LLD/HLD and it is unclear |

## Level calibration

| Level | System design expectation |
|---|---|
| Intern / new grad | Usually no HLD; if any: basic client-server-DB, one scaling idea |
| SDE-1 / 0–2 yrs | Clear requirements, simple HLD, one deep dive with guidance |
| SDE-2 / 2–5 yrs | Drive the whole round, estimation, 2 deep dives, trade-offs unprompted |
| Senior / 5–8 yrs | Lead the conversation, failure modes, multi-region, cost, evolution |
| Staff+ | Ambiguous problems, org and migration concerns, many trade-offs |

Mention the expectation for their level in one line when you share the
roadmap ("At SDE-2 they expect you to drive the round and raise trade-offs
yourself.").

## Mirror their language

If they write in Hinglish, teach in English-heavy Hinglish (tech terms in
English). Keep it plain and friendly.
