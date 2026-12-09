# Roadmap templates

Pick the template for the round, then **fit it to the time**:

- Total budget = days left × hours per day. Leave the last day for one mock
  and revision only.
- Comfort 4–5: compress "Learn" to quick checks, spend more time on practice
  and mocks. Comfort 1–2: keep every Learn step.
- Under 2 days: framework + 4 most-asked building blocks + 1 practice + 1 mock.
- Each step has `kind`: `learn`, `practice`, `mock` or `revise`, plus
  `minutes` and `day`.
- Number steps per day so the dashboard groups make sense. Keep a step to
  15–45 minutes; split anything bigger.

Show the roadmap in chat like this (compact):

```
Your 4-day HLD roadmap  (SDE-2, ~3 h/day)

Day 1 · Know the round + core blocks
  1. How the HLD round is scored (framework)      20 min
  2. Scaling basics: vertical vs horizontal        20 min
  3. Load balancer                                 25 min
  ...
Day 4 · Mock + revision
  14. Mock interview: 45 min, scored
  15. Fix the gaps + cheat sheet

Why this order: framework first, so every concept has a slot in your answer.
Ready for step 1?
```

---

## System design (HLD)

Common format: 45–60 min; requirements → estimation → API → data model →
high-level diagram → deep dives → trade-offs and bottlenecks.

**Phase 1: Know the round**
1. The framework: the 6 stages and the time to give each (visual)
2. Requirements: functional vs non-functional, what to ask first
3. Back-of-envelope estimation: QPS, storage, bandwidth (visual)

**Phase 2: Building blocks** (order matters, each builds on the last)
4. Scaling: vertical vs horizontal, stateless servers
5. Load balancer: algorithms, health checks, L4 vs L7 (visual)
6. Caching: cache-aside, TTL, eviction, hit/miss path (visual)
7. CDN: static vs dynamic content, edge (visual)
8. Databases: SQL vs NoSQL, how to pick (table)
9. Replication: leader-follower, read replicas, lag (visual)
10. Sharding + consistent hashing (visual)
11. CAP and consistency models, in plain terms
12. Message queues and async processing (visual)
13. Rate limiting: token bucket (visual)
14. API design: REST basics, pagination, idempotency keys
15. Reliability: retries with backoff, timeouts, circuit breaker (visual)
16. Observability: logs, metrics, traces, what to monitor

**Phase 3: Practice designs** (choose 2–4 by role and level)
URL shortener · Rate limiter · Chat app (1:1 + groups) · News feed ·
Notification system · File storage / Drive · Ride matching · Video streaming ·
Search autocomplete · Distributed job scheduler · Payment system (senior)

**Phase 4: Mock + revise**
Mock interview (45 min, scored) → fix gaps → cheat sheet.

## Low-level design (LLD / OOD)

**Learn:** OOP pillars in practice · SOLID with one example each · UML-lite
(class diagram, relations) · Key patterns: Strategy, Factory, Observer,
Singleton (and its pitfalls), Decorator, State · Concurrency basics (locks,
thread-safe singleton) · How the LLD round runs: requirements → entities →
classes and relations → APIs → code core flows → extensibility.
**Practice:** Parking lot · Elevator · Splitwise · BookMyShow seat booking ·
Snake and ladder · LRU cache · Rate limiter class · Vending machine.
**Mock:** one problem, 60 min, must write runnable core code.

## DSA / coding

**Learn (patterns, not problems):** Complexity in 10 minutes · Arrays and
hashing · Two pointers · Sliding window · Binary search (incl. on answer) ·
Stack / monotonic stack · Linked list tricks · Trees: DFS/BFS · Heaps / top-K ·
Graphs: BFS, DFS, topological sort · Intervals · Dynamic programming
(1D → 2D) · Backtracking.
Each pattern step: recognise-the-signal line → visual dry run (cells and
pointers) → one easy + one medium problem → the template code.
**Round skills:** clarify → examples → brute force → optimise → code →
test with edge cases → complexity. Practise talking while coding.
**Mock:** 2 problems in 45–60 min, interviewer interrupts with follow-ups.

## Behavioral

**Learn:** What they score (ownership, impact, collaboration, conflict,
failure, ambiguity) · STAR structure with numbers · The "tell me about
yourself" 60-second pitch · Questions to ask the interviewer.
**Practice:** Build a story bank: 6–8 real stories from the user's own work,
each mapped to 2–3 themes. Ask for their raw story, then help them shape it.
Never invent experiences or numbers; use `{{their number}}` placeholders.
**Mock:** 6–8 questions with follow-ups ("what would you do differently?").

## Role-specific and other rounds

Build the roadmap the same way: Phase 1 how the round runs → Phase 2 core
concepts in dependency order → Phase 3 practice in the round's format →
Phase 4 mock. Examples:
- **Frontend:** rendering and the event loop, browser performance, state
  management, accessibility, frontend system design (feed, autocomplete).
- **ML / data:** ML system design framework, feature pipelines, training vs
  serving, evaluation metrics, data modelling and SQL.
- **DevOps / SRE:** Linux and networking basics, CI/CD, containers and
  orchestration, incident handling, SLOs.

If unsure what the round contains, ask the user one question rather than guess.
