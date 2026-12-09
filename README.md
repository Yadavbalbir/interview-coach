# interview-coach

**Your personal interview prep coach, as a Claude skill.**
Tell it which round you have and when. It shares a roadmap upfront, teaches one
concept at a time with animated visuals, runs practice questions, then puts you
through a strict mock interview with a scorecard.

![Prep dashboard](docs/dashboard.png)

```bash
npx skills add Yadavbalbir/interview-coach -g -a claude-code -y
```

Then open Claude Code in any folder and say:

> I have a system design interview in 4 days. Help me prepare.

---

## How it works

```
1. Intake     →  round type, role, level, date, time per day, how rusty you are
2. Roadmap    →  a day-by-day plan, shown upfront, before any teaching
3. Learn      →  one concept per step: simple explanation → animated visual
                 → lines to say in the interview → one quick check
4. Practice   →  real questions, hints only when you are stuck
5. Mock       →  Claude plays a strict interviewer, then scores you
6. Revise     →  every gap becomes a fix step, plus a one-page cheat sheet
```

Everything lives in an `interview-prep/` folder that Claude creates where you
run it. Open `interview-prep/index.html` and the dashboard updates live as you
go.

### Animated, step-by-step visuals

Claude draws concepts that have moving parts (request paths, cache misses,
sharding, pointers) as visuals you click through, like a teacher at a
whiteboard.

![Caching visual](docs/caching.gif)

### Mock interview scorecard

![Mock scorecard](docs/mock-scorecard.png)

<sub>Screenshots use demo data.</sub>

## Supported rounds

| Round | What the roadmap covers |
|---|---|
| System design (HLD) | the 45-min framework, estimation, load balancing, caching, CDN, SQL vs NoSQL, replication, sharding, queues, rate limiting, reliability, then practice designs and a mock |
| Low-level design (LLD) | OOP + SOLID, key design patterns, class diagrams, classic problems (parking lot, elevator, LRU cache…) |
| DSA / coding | patterns (two pointers, sliding window, BFS/DFS, DP…) with visual dry runs, then timed problems |
| Behavioral | STAR stories built from *your* real experience, the 60-second intro, follow-up drills |
| Role-specific | frontend, backend, ML, DevOps…: Claude builds a roadmap in the same shape |

## Install

**Claude Code (recommended)**

```bash
npx skills add Yadavbalbir/interview-coach -g -a claude-code -y
```

Or copy it by hand:

```bash
git clone https://github.com/Yadavbalbir/interview-coach
cp -R interview-coach/skills/interview-coach ~/.claude/skills/
```

**Other coding agents** (Codex, Cursor, Gemini CLI…): `npx skills add
Yadavbalbir/interview-coach` and pick your agent.

**Claude app (claude.ai / desktop chat):** zip the `skills/interview-coach`
folder and upload it as a custom skill in Claude's settings (needs a plan with
skills enabled). There, visuals appear as artifacts in the chat instead of the
local dashboard.

## Try the demo without installing

Clone the repo and open `examples/demo-hld/index.html` in your browser. It is
a sample 4-day HLD prep halfway through (demo data).

## What's inside

```
skills/interview-coach/
├── SKILL.md                    the coach's playbook (flow + rules)
├── references/
│   ├── intake.md               first questions + level expectations
│   ├── roadmaps.md             roadmap templates per round type
│   ├── teaching.md             one-step-at-a-time teaching loop
│   ├── visuals.md              how to build animated visuals
│   ├── practice-and-mock.md    hint ladder, mock rules, scoring rubric
│   └── data-format.md          dashboard data format
└── assets/
    ├── app/                    the dashboard (index.html) + visual engine (lib/)
    ├── templates/visual.html   starting point for a new visual
    └── examples/               load balancer, caching, sharding, HLD framework, two pointers
```

The visual engine (`assets/app/lib/viz.js`) is a small dependency-free script.
A visual is a short spec: nodes, arrows, and steps that reveal, highlight and
animate requests:

```js
Viz.render({
  title: "Caching (cache-aside)",
  nodes: [
    { id: "app", kind: "service", label: "App server", x: 390, y: 280 },
    { id: "cache", kind: "cache", label: "Redis", x: 720, y: 130 },
    { id: "db", kind: "db", label: "Database", x: 720, y: 420 }
  ],
  edges: [{ from: "app", to: "cache" }, { from: "app", to: "db" }],
  steps: [
    { title: "Cache miss", say: "Not in the cache? Read the DB, then fill the cache.",
      flow: [["app", "cache", "get"], ["app", "db", "query"], ["app", "cache", "set"]],
      badge: { cache: { text: "MISS", tone: "bad" } } }
  ]
});
```

## Privacy

Your details stay in the local `interview-prep/` folder. The dashboard and
visuals are plain HTML files: no server, no tracking, no network calls.

## Good to know

- Mock scores and verdicts are a practice guide, not a real hiring decision.
- The coach uses common, publicly known interview formats. It does not claim
  to know what a specific company will ask.

## Contributing

Ideas and PRs are welcome: new roadmap templates, more example visuals, better
rubrics. Run `scripts/build-demo.sh` to rebuild the demo after changing the
assets.

## License

MIT
