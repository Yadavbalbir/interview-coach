# Visuals: animated, step-through diagrams

Each visual is one HTML file that calls `Viz.render(spec)`. The engine
(`assets/app/lib/viz.js`) draws nodes and arrows, reveals them step by step,
animates request "packets" along arrows, and shows a caption per step with
Prev / Next / Play controls (arrow keys work too).

Start from `assets/templates/visual.html`, save as
`interview-prep/visuals/NN-slug.html` (NN = step number), set the step's
`visual` field in `data.js`, and open the file. Good examples to copy from:
`assets/examples/`.

## Spec

```js
Viz.render({
  title: "Caching: cache-aside",            // **bold** and `code` allowed
  subtitle: "Why reads get 10x faster",
  width: 1000, height: 560,                 // optional, default canvas
  pointsTitle: "Say this in the interview", // optional heading for points
  nodes: [
    { id: "app", kind: "service", label: "App server", sub: "stateless", x: 480, y: 280 },
    // kind: client user lb gateway service server worker db cache queue cdn
    //       storage external box cell note
    // optional: w, h, tag (overrides the small caps tag, "" hides it), color
  ],
  groups: [ { id: "dc", label: "Region A", x: 300, y: 120, w: 400, h: 300 } ],
  edges: [
    { from: "app", to: "cache", label: "GET" },  // optional: dashed, both, noArrow, id
  ],
  steps: [
    {
      title: "Cache hit",                 // small heading
      say: "The app asks **Redis** first. Found it: done in ~1 ms.",
      show: ["cache"],                    // reveal (cumulative across steps)
      hide: [],                           // hide again from this step on
      focus: ["app", "cache"],            // highlight these, dim the rest
      flow: [["user","app","GET /feed"], ["app","cache"]],  // animated packets
      parallel: false,                    // default: flows play one after another
      speed: 1300,                        // ms per hop
      badge: { cache: { text: "HIT", tone: "ok" } },        // tone: ok bad warn ac ac2
      points: ["Cache-aside: app reads cache, on miss reads DB and fills cache."],
      table: { head: ["", "SQL", "NoSQL"], rows: [["Schema", "fixed", "flexible"]] },
      ask: "What happens on a cache miss?"
    }
  ]
});
```

Visibility rule: an element named in any step's `show` starts hidden and
appears at that step. Everything else is visible from step 1. Edges appear
once both their nodes are visible (or when their `id` is shown).

A flow between two nodes with no edge draws a temporary dashed arrow for that
step only (good for "the request that never happens" or a one-off call).

## Layout grid (canvas 1000 × 560, x/y = node centre)

```
columns x: 110  290  500  710  890
rows    y:  90  200  300  410  500
```
- Left to right = request direction (client → edge → app → data).
- Keep ≥ 40 px between boxes. Default box is ~170 × 64; db is 150 × 84.
- Up to ~8 nodes per visual. More than that: split into two visuals.
- Replicas or shards: stack vertically in one column (y 160 / 290 / 420).
- `cell` nodes (64 × 64) in a row make arrays: x = 200 + i*80, same y.
  Use `badge` for pointers ("i", "j", "mid") and `focus` for the active window.
- `note` nodes are plain text labels (no box), handy for "1 ms" or "slow!".

## Story pattern (5–7 steps)

1. **The setup**: the everyday situation, simplest version (1–2 nodes).
2. **The problem**: show it breaking or slowing (badge `bad`, slow flow).
3. **The idea**: reveal the new component, one flow through it.
4. **The normal path**: full flow, focus on the new part.
5. **The edge case**: miss, failure, lag, hot key (badge `warn`).
6. **Trade-off / when not to use it**: table or points.
7. **Check**: recap line + `ask`.

## Ready-made ideas

| Concept | Nodes | Key steps |
|---|---|---|
| HLD framework | 6 `box` nodes left to right, one per stage | reveal each stage with minutes badge |
| Load balancer | users, lb, 3 servers | round robin flows, one server down (badge DOWN), health check |
| Caching | user, app, cache, db | hit, miss → db → fill, TTL expiry, stampede |
| CDN | users in 2 regions, cdn edges, origin | first request goes to origin, next served at edge |
| Replication | app, leader db, 2 followers | write to leader, async copy, read from follower shows lag |
| Sharding | app, router, 3 db shards | key → hash → shard, hot shard badge, re-sharding pain |
| Consistent hashing | `note` ring labels or cells as ring positions | add a node, only neighbours move |
| Queue | producer, queue, 2 workers | burst fills queue, workers drain, retry + DLQ |
| Rate limiter | user, limiter, api | tokens as badge counts, 429 when empty |
| Circuit breaker | service, breaker, downstream | closed → failures → open → half-open |
| Two pointers | 6–8 `cell`s | i/j badges move, focus window |
| Sliding window | cells | grow/shrink focus, badge running sum |

## Quality checklist (check before opening)

- Opens without errors; every `flow` and `edge` names real node ids.
- No overlapping boxes or labels (check the grid).
- Each step changes something visible.
- Captions ≤ 2 sentences; interview points ≤ 3 per step.
- The final step has an `ask`.
- Numbers are labelled approximate.

## Not a box-and-arrow concept?

Write custom HTML/SVG in the same file, using the CSS variables from
`viz.css` (`--bg --panel --ink --muted --ac --ac2 --ok --bad`) so it matches
the theme, and keep the same Prev / Next step idea. Examples: a DP table
filling cell by cell, or a timeline of the 45-minute round.
