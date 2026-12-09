# data.js format (dashboard state)

`interview-prep/data.js` is a script, not plain JSON, so the dashboard can
load it from `file://` without a server. The file is exactly:

```js
window.PREP = {
  "version": 1,
  "updated": "2026-12-09T10:30:00Z",
  "profile": {
    "interviewType": "System design (HLD)",
    "role": "Backend engineer",
    "level": "SDE-2 · 4 yrs",
    "company": "",                 // optional
    "round": "60 min with a senior engineer",   // optional
    "date": "2026-12-13",          // YYYY-MM-DD, drives the countdown
    "hoursPerDay": 3,
    "comfort": 2,
    "language": "English"
  },
  "roadmap": [
    {
      "phase": "Know the round",
      "steps": [
        {
          "id": "framework",                 // unique, kebab-case
          "title": "How the HLD round is scored",
          "kind": "learn",                   // learn | practice | mock | revise
          "status": "current",               // todo | current | done | skipped
          "day": 1,
          "minutes": 20,
          "summary": "Six stages, in order, with time for each.",
          "visual": "visuals/01-framework.html",   // optional, relative path
          "points": ["Line they can say in the interview"],
          "check": { "q": "Quick check question", "result": "correct", "note": "optional" }
        }
      ]
    }
  ],
  "mocks": [
    {
      "id": "mock-1",
      "title": "Design a URL shortener",
      "status": "done",                      // scheduled | done
      "date": "2026-12-12",
      "minutes": 45,
      "verdict": "Lean hire",
      "scores": [ { "area": "Requirements", "score": 3, "max": 4, "note": "evidence" } ],
      "strengths": ["..."],
      "gaps": ["..."],
      "report": "mocks/mock-1.md"
    }
  ],
  "next": "Step 6: Database sharding. Say 'next' when ready."
};
```

Rules:
- Valid JSON inside `window.PREP = …;` (double quotes, no trailing commas, no
  comments: the comments above are only for this doc).
- Exactly one step is `current` while learning. Mark it `done` and the next
  one `current` together, in the same write.
- Rewrite the whole file on every update and bump `updated`.
- Only fill `check.result` after the user has answered.
- `next` is one short line shown at the bottom of the dashboard.
