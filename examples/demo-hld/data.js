window.PREP = {
  "version": 1,
  "updated": "2026-12-10T19:40:00Z",
  "demo": true,
  "profile": {
    "interviewType": "System design (HLD)",
    "role": "Backend engineer",
    "level": "SDE-2 · 4 yrs",
    "company": "",
    "round": "60 min HLD with a senior engineer",
    "date": "2026-12-13",
    "hoursPerDay": 3,
    "comfort": 2,
    "language": "English"
  },
  "roadmap": [
    {
      "phase": "Day 1 · Know the round",
      "steps": [
        { "id": "framework", "title": "How the HLD round is scored", "kind": "learn", "status": "done", "day": 1, "minutes": 20,
          "summary": "Six stages in order: requirements, estimation, API, data model, high-level design, deep dives. Trade-offs at every stage.",
          "visual": "visuals/01-hld-framework.html",
          "points": ["\"Before I design, let me confirm the requirements.\"", "Keep an eye on the clock: deep dives decide the level."],
          "check": { "q": "The interviewer says \"Design Instagram.\" What do you do first?", "result": "correct" } },
        { "id": "requirements", "title": "Requirements: functional vs non-functional", "kind": "learn", "status": "done", "day": 1, "minutes": 20,
          "summary": "Functional = what it does. Non-functional = how well: scale, latency, availability, consistency.",
          "points": ["Ask about scale and read/write ratio before anything else."],
          "check": { "q": "Name two non-functional requirements for a payments system.", "result": "partial", "note": "Got consistency, missed auditability." } },
        { "id": "estimation", "title": "Back-of-envelope estimation", "kind": "learn", "status": "done", "day": 1, "minutes": 25,
          "summary": "Requests per second and storage per year, rounded hard. 1 day ≈ 100K seconds.",
          "points": ["\"Roughly 100M writes a day, so about 1K writes a second, peak maybe 3x.\""],
          "check": { "q": "50M daily users, 10 reads each. Reads per second?", "result": "correct", "note": "~5K/s average." } },
        { "id": "scaling", "title": "Scaling: vertical vs horizontal", "kind": "learn", "status": "done", "day": 1, "minutes": 15,
          "summary": "Bigger machine vs more machines. Horizontal needs stateless servers.",
          "check": { "q": "Why must servers be stateless to scale out?", "result": "correct" } },
        { "id": "load-balancer", "title": "Load balancer", "kind": "learn", "status": "done", "day": 1, "minutes": 25,
          "summary": "Many servers look like one; dead servers are skipped via health checks.",
          "visual": "visuals/05-load-balancer.html",
          "points": ["Round robin by default, least connections for long requests.", "The LB needs a standby so it is not a single point of failure."],
          "check": { "q": "A user's cart disappears on refresh. What did we forget?", "result": "correct", "note": "Session state on the server: move it to Redis." } }
      ]
    },
    {
      "phase": "Day 2 · Data and speed",
      "steps": [
        { "id": "caching", "title": "Caching (cache-aside)", "kind": "learn", "status": "done", "day": 2, "minutes": 30,
          "summary": "Check the cache first; on a miss read the DB and fill the cache. Handle staleness with TTL + invalidation.",
          "visual": "visuals/06-caching.html",
          "points": ["\"Cache-aside with Redis, TTL plus invalidate-on-write.\"", "Plan for cache failure: stampede protection."],
          "check": { "q": "Bank balance or like count: which do you cache?", "result": "correct" } },
        { "id": "cdn", "title": "CDN", "kind": "learn", "status": "done", "day": 2, "minutes": 15,
          "summary": "Static files served from an edge near the user; the origin only sees the first request.",
          "check": { "q": "Would you put an API response for a user's private inbox on a CDN?", "result": "correct" } },
        { "id": "sql-nosql", "title": "SQL vs NoSQL: how to pick", "kind": "learn", "status": "done", "day": 2, "minutes": 25,
          "summary": "Pick by access pattern: relations and transactions vs simple key lookups at huge scale.",
          "check": { "q": "Chat messages for 1B users: SQL or a wide-column store? Why?", "result": "partial", "note": "Revisit partition keys." } },
        { "id": "replication", "title": "Replication and read replicas", "kind": "learn", "status": "done", "day": 2, "minutes": 20,
          "summary": "Writes to the leader, reads from followers. Followers can lag behind.",
          "check": { "q": "User updates their profile and sees the old one. Why?", "result": "correct" } },
        { "id": "sharding", "title": "Sharding + consistent hashing", "kind": "learn", "status": "current", "day": 2, "minutes": 30,
          "summary": "Split data across databases by a shard key. Choose a key that spreads load; consistent hashing keeps re-sharding cheap.",
          "visual": "visuals/10-sharding.html",
          "points": ["\"Shard by user_id so a user's data stays on one shard.\"", "Watch for hot keys (celebrities) and cross-shard queries."],
          "check": { "q": "You shard orders by user_id. How do you answer \"top 10 products today\"?" } },
        { "id": "cap", "title": "CAP and consistency, in plain words", "kind": "learn", "status": "todo", "day": 2, "minutes": 20 }
      ]
    },
    {
      "phase": "Day 3 · Async + practice",
      "steps": [
        { "id": "queues", "title": "Message queues and async work", "kind": "learn", "status": "todo", "day": 3, "minutes": 25 },
        { "id": "rate-limit", "title": "Rate limiting: token bucket", "kind": "learn", "status": "todo", "day": 3, "minutes": 20 },
        { "id": "api", "title": "API design: pagination + idempotency", "kind": "learn", "status": "todo", "day": 3, "minutes": 20 },
        { "id": "reliability", "title": "Retries, timeouts, circuit breaker", "kind": "learn", "status": "todo", "day": 3, "minutes": 20 },
        { "id": "p-url", "title": "Practice: Design a URL shortener", "kind": "practice", "status": "todo", "day": 3, "minutes": 45 },
        { "id": "p-chat", "title": "Practice: Design a chat app", "kind": "practice", "status": "todo", "day": 3, "minutes": 50 }
      ]
    },
    {
      "phase": "Day 4 · Mock + revise",
      "steps": [
        { "id": "mock-1", "title": "Mock interview (45 min, scored)", "kind": "mock", "status": "todo", "day": 4, "minutes": 60 },
        { "id": "fix", "title": "Fix the gaps from the mock", "kind": "revise", "status": "todo", "day": 4, "minutes": 45 },
        { "id": "cheatsheet", "title": "One-page cheat sheet", "kind": "revise", "status": "todo", "day": 4, "minutes": 20 }
      ]
    }
  ],
  "mocks": [],
  "next": "Finish the sharding visual, then answer the quick check."
};
