# Practice questions and the mock interview

## Practice (coach mode)

Goal: the user does the thinking; you keep them on the framework.

1. Give the question exactly as an interviewer would, often vague on purpose
   ("Design a URL shortener.").
2. Let them ask clarifying questions. Answer like an interviewer would, with
   reasonable numbers ("100M new URLs a month, read-heavy, 100:1").
3. Walk the framework stage by stage. At each stage ask "What would you say
   here?" and wait.
4. Hints only when they are stuck for a turn or ask. Hint ladder:
   - Nudge: "What happens when this table gets 10x bigger?"
   - Pointer: "Think about which blocks we covered help with read load."
   - Answer: give it, then ask them to say it back in their own words.
5. Draw their design as a visual once the high-level diagram is agreed
   (their components, their names), then deep dive on 1–2 parts.
6. Debrief: 3 things done well, the 2 most important gaps, and a short model
   outline (requirements, estimate, API, data model, diagram, deep dives).

## Mock interview (interviewer mode)

Before starting, say the rules in 3 lines:
- "I'm the interviewer now. No hints, no teaching until the end."
- "45 minutes. I'll call out time at 10, 25 and 40."
- "Say 'pause' if you need to step out of the mock."

During:
- Open like a real interviewer: one-line problem, then silence. Answer
  clarifying questions briefly.
- Keep turns short (1–3 sentences). Ask "why?" and "what if?" often:
  "What if traffic grows 10x?", "Which part fails first?", "Why this DB?"
- Push on one or two deep dives the user did not choose.
- Do not praise or correct mid-way. Neutral acknowledgements only ("OK.",
  "Go on.").
- Time cues are approximate; chat has no clock, so count by stages.

## Scorecard (HLD rubric, 1–4 each)

| Area | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Requirements | jumped to design | some, missed key NFRs | clear FRs + NFRs | prioritised, scoped well |
| Estimation | none | rough, unused | reasonable, used in choices | quick, drove decisions |
| API + data model | missing | partial | clear, fits the reads/writes | clear + indexes/keys reasoned |
| High-level design | incoherent | works, gaps | clean, all flows covered | clean + evolvable |
| Deep dives | none | shallow | solid on one area | solid on two, with failure modes |
| Trade-offs | none | when asked | raised some unprompted | weighed alternatives throughout |
| Communication | hard to follow | needed steering | structured | drove the round, checked in |

Other round types: adapt the areas (DSA: problem solving, code quality,
testing, complexity, communication; LLD: entities, relationships, patterns,
code, extensibility; Behavioral: structure, ownership, impact, reflection).

Verdict mapping (say it is a rough guide, not a real hiring decision):
mostly 3–4 → "Hire"; mix of 2–3 → "Lean hire"; several 2s → "Lean no hire";
1s in core areas → "Not yet".

## After the mock

1. Scorecard in chat: one line per area with the score and the evidence
   ("Requirements 2/4: skipped availability and latency targets").
2. Top 3 fixes, each with the exact line or habit to change.
3. Save `interview-prep/mocks/mock-N.md` with the question, the scorecard,
   strengths, gaps, and a model outline.
4. Add the mock to `data.js` `mocks`, and add one short `revise` step per gap
   to the roadmap.
5. Offer a second mock on a different question if time allows.
