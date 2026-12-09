/* interview-coach: tiny engine for step-by-step animated concept visuals.
 *
 * Usage (see references/visuals.md for the full spec):
 *   <div id="viz"></div>
 *   <script src="../lib/viz.js"></script>
 *   <script>Viz.render({ title, nodes, edges, steps })</script>
 *
 * No dependencies, works from file://, ~400 lines.
 */
(function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";

  var KINDS = {
    client:   { shape: "pill", w: 160, h: 58, tag: "CLIENT" },
    user:     { shape: "pill", w: 150, h: 58, tag: "USER", color: "client" },
    lb:       { shape: "rect", w: 180, h: 64, tag: "LOAD BALANCER" },
    gateway:  { shape: "rect", w: 180, h: 64, tag: "API GATEWAY", color: "lb" },
    service:  { shape: "rect", w: 170, h: 64, tag: "SERVICE" },
    server:   { shape: "rect", w: 150, h: 60, tag: "SERVER", color: "service" },
    worker:   { shape: "rect", w: 160, h: 60, tag: "WORKER" },
    db:       { shape: "cyl",  w: 150, h: 84, tag: "DATABASE" },
    cache:    { shape: "rect", w: 160, h: 60, tag: "CACHE" },
    queue:    { shape: "queue", w: 200, h: 62, tag: "QUEUE" },
    cdn:      { shape: "pill", w: 160, h: 58, tag: "CDN" },
    storage:  { shape: "cyl",  w: 150, h: 84, tag: "OBJECT STORE" },
    external: { shape: "rect", w: 170, h: 60, tag: "EXTERNAL" },
    box:      { shape: "rect", w: 170, h: 60, tag: "", color: "service" },
    cell:     { shape: "rect", w: 64, h: 64, tag: "" },
    note:     { shape: "none", w: 220, h: 30, tag: "" }
  };

  function el(tag, attrs, parent) {
    var n = document.createElementNS(NS, tag);
    for (var k in attrs) if (attrs[k] !== undefined && attrs[k] !== null) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }
  function h(tag, cls, parent, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html !== undefined) n.innerHTML = html;
    if (parent) parent.appendChild(n);
    return n;
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  // tiny inline markdown: **bold**, `code`
  function md(s) {
    return esc(s).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");
  }
  function arr(x) { return x == null ? [] : Array.isArray(x) ? x : [x]; }
  function qs(name) {
    var m = new RegExp("[?&]" + name + "=([^&#]*)").exec(location.search);
    return m ? decodeURIComponent(m[1]) : null;
  }

  function theme() {
    var t = qs("theme");
    try { t = t || localStorage.getItem("ic-theme"); } catch (e) {}
    return t === "light" ? "light" : "dark";
  }

  function render(spec, root) {
    root = root || document.getElementById("viz") || document.body;
    document.documentElement.setAttribute("data-theme", theme());
    if (qs("embed")) document.body.classList.add("vz-embed");
    try {
      build(spec, root);
    } catch (err) {
      root.innerHTML = "";
      h("div", "vz-err", root, esc("Visual could not be drawn:\n" + (err && err.message ? err.message : err)));
      if (window.console) console.error(err);
    }
  }

  function build(spec, root) {
    var W = spec.width || 1000, H = spec.height || 560;
    var nodes = spec.nodes || [], edges = spec.edges || [], groups = spec.groups || [];
    var steps = spec.steps && spec.steps.length ? spec.steps : [{ say: "" }];
    var byId = {};
    nodes.forEach(function (n) {
      if (!n.id) throw new Error("Every node needs an id");
      if (byId[n.id]) throw new Error("Duplicate node id: " + n.id);
      var k = KINDS[n.kind] || KINDS.box;
      n._k = k;
      n._w = n.w || k.w; n._h = n.h || k.h;
      if (typeof n.x !== "number" || typeof n.y !== "number") throw new Error("Node " + n.id + " needs numeric x and y (its centre)");
      byId[n.id] = n;
    });
    edges.forEach(function (e) {
      if (!byId[e.from] || !byId[e.to]) throw new Error("Edge " + e.from + " -> " + e.to + " points to a missing node");
      e._id = e.id || e.from + "-" + e.to;
    });

    // ---- visibility per step (cumulative show / hide) ----
    var mentioned = {};
    steps.forEach(function (s) { arr(s.show).concat(arr(s.hide)).forEach(function (id) { mentioned[id] = true; }); });
    var visible = {};
    nodes.forEach(function (n) { if (!mentioned[n.id]) visible[n.id] = true; });
    groups.forEach(function (g) { if (!mentioned[g.id]) visible[g.id] = true; });
    edges.forEach(function (e) { if (!mentioned[e._id]) visible[e._id] = true; });
    var visAt = steps.map(function (s) {
      arr(s.show).forEach(function (id) { visible[id] = true; });
      arr(s.hide).forEach(function (id) { delete visible[id]; });
      var copy = {}; for (var k in visible) copy[k] = true; return copy;
    });

    // ---- DOM skeleton ----
    root.innerHTML = "";
    var wrap = h("div", "vz", root);
    var head = h("div", "vz-head", wrap);
    if (spec.title) h("h1", "vz-title", head, md(spec.title));
    if (spec.subtitle) h("span", "vz-sub", head, md(spec.subtitle));
    var tbtn = h("button", "vz-btn vz-theme", head, theme() === "light" ? "Dark" : "Light");
    tbtn.title = "Switch theme";
    tbtn.onclick = function () {
      var t = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", t);
      tbtn.textContent = t === "light" ? "Dark" : "Light";
      try { localStorage.setItem("ic-theme", t); } catch (e) {}
    };

    // fit the view to the content (unless fit: false), so small diagrams are not lost in empty space
    var vb = [0, 0, W, H];
    if (spec.fit !== false && nodes.length) {
      var x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      nodes.forEach(function (n) {
        x0 = Math.min(x0, n.x - n._w / 2); x1 = Math.max(x1, n.x + n._w / 2);
        y0 = Math.min(y0, n.y - n._h / 2); y1 = Math.max(y1, n.y + n._h / 2 + (n.kind === "cell" ? 40 : 0));
      });
      groups.forEach(function (g) { x0 = Math.min(x0, g.x); y0 = Math.min(y0, g.y); x1 = Math.max(x1, g.x + g.w); y1 = Math.max(y1, g.y + g.h); });
      var px = 50, pt = 46, pb = 36;
      x0 -= px; x1 += px; y0 -= pt; y1 += pb;
      var bw0 = x1 - x0, bh0 = y1 - y0;
      if (bw0 < 640) { x0 -= (640 - bw0) / 2; bw0 = 640; }   // never zoom in too far
      if (bh0 < 280) { y0 -= (280 - bh0) / 2; bh0 = 280; }
      vb = [x0, y0, bw0, bh0];
    }
    var stage = h("div", "vz-stage", wrap);
    var svg = el("svg", { viewBox: vb.join(" "), role: "img", "aria-label": spec.title || "diagram" }, stage);
    var defs = el("defs", {}, svg);
    ["vz-arrow", "vz-arrow-hot"].forEach(function (cls) {
      var m = el("marker", { id: cls, viewBox: "0 0 10 10", refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: "auto-start-reverse" }, defs);
      el("path", { d: "M0,0 L10,5 L0,10 z", "class": cls }, m);
    });
    var gLayer = el("g", {}, svg), eLayer = el("g", {}, svg), nLayer = el("g", {}, svg), pLayer = el("g", {}, svg), bLayer = el("g", {}, svg);

    // groups (dashed zones)
    var gEls = {};
    groups.forEach(function (g) {
      var gg = el("g", { "class": "vz-group" }, gLayer);
      el("rect", { x: g.x, y: g.y, width: g.w, height: g.h, rx: 18 }, gg);
      if (g.label) el("text", { x: g.x + 14, y: g.y + 22 }, gg).textContent = g.label;
      gEls[g.id] = gg;
    });

    // nodes
    var nEls = {};
    nodes.forEach(function (n) {
      var k = n._k, w = n._w, hh = n._h, x = n.x - w / 2, y = n.y - hh / 2;
      var colorKey = k.color || n.kind || "service";
      var g = el("g", { "class": "vz-node k-" + (n.kind || "box"), style: "--kc: " + (n.color || "var(--k-" + colorKey + ", var(--ac))") }, nLayer);
      if (k.shape === "pill") {
        el("rect", { "class": "body", x: x, y: y, width: w, height: hh, rx: hh / 2 }, g);
        el("rect", { "class": "tint", x: x, y: y, width: w, height: hh, rx: hh / 2 }, g);
      } else if (k.shape === "cyl") {
        var ry = 11;
        el("path", { "class": "body", d: "M" + x + "," + (y + ry) + " a" + w / 2 + "," + ry + " 0 0 1 " + w + ",0 v" + (hh - 2 * ry) + " a" + w / 2 + "," + ry + " 0 0 1 " + -w + ",0 z" }, g);
        el("path", { "class": "tint", d: "M" + x + "," + (y + ry) + " a" + w / 2 + "," + ry + " 0 0 1 " + w + ",0 v" + (hh - 2 * ry) + " a" + w / 2 + "," + ry + " 0 0 1 " + -w + ",0 z" }, g);
        el("path", { "class": "body", d: "M" + x + "," + (y + ry) + " a" + w / 2 + "," + ry + " 0 0 0 " + w + ",0", fill: "none" }, g);
      } else if (k.shape === "queue") {
        el("rect", { "class": "body", x: x, y: y, width: w, height: hh, rx: 10 }, g);
        el("rect", { "class": "tint", x: x, y: y, width: w, height: hh, rx: 10 }, g);
        for (var i = 0; i < 4; i++) el("rect", { "class": "slot", x: x + w - 26 - i * 16, y: y + 10, width: 10, height: hh - 20, rx: 3 }, g);
      } else if (k.shape !== "none") {
        el("rect", { "class": "body", x: x, y: y, width: w, height: hh, rx: n.kind === "cell" ? 8 : 12 }, g);
        el("rect", { "class": "tint", x: x, y: y, width: w, height: hh, rx: n.kind === "cell" ? 8 : 12 }, g);
      }
      var tag = n.tag !== undefined ? n.tag : k.tag;
      var labelX = k.shape === "queue" ? x + (w - 70) / 2 + 2 : n.x;
      var hasSub = !!n.sub, hasTag = !!tag && k.shape !== "none";
      var ly = n.y + (hasTag ? 6 : 0) + (hasSub ? -6 : 0) + 6;
      if (hasTag) el("text", { "class": "tag", x: labelX, y: y + (k.shape === "cyl" ? 38 : 17), "text-anchor": "middle" }, g).textContent = tag;
      el("text", { "class": "label", x: labelX, y: ly + (k.shape === "cyl" ? 10 : 0), "text-anchor": "middle" }, g).textContent = n.label != null ? n.label : n.id;
      if (hasSub) el("text", { "class": "sub", x: labelX, y: ly + 18 + (k.shape === "cyl" ? 8 : 0), "text-anchor": "middle" }, g).textContent = n.sub;
      nEls[n.id] = g;
    });

    // geometry: clip a segment to node borders
    function border(n, dx, dy) {
      var hw = n._w / 2 + 4, hh2 = n._h / 2 + 4;
      if (n.kind === "note") { hw = 10; hh2 = 10; }
      var tx = dx === 0 ? Infinity : hw / Math.abs(dx), ty = dy === 0 ? Infinity : hh2 / Math.abs(dy);
      var t = Math.min(tx, ty);
      return { x: n.x + dx * t, y: n.y + dy * t };
    }
    function seg(a, b) {
      var dx = b.x - a.x, dy = b.y - a.y, len = Math.sqrt(dx * dx + dy * dy) || 1;
      dx /= len; dy /= len;
      var p1 = border(a, dx, dy), p2 = border(b, -dx, -dy);
      return { x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y };
    }

    // edges
    var eEls = {}, eByPair = {};
    edges.forEach(function (e) {
      var s = seg(byId[e.from], byId[e.to]);
      var g = el("g", { "class": "vz-edge" + (e.dashed ? " dashed" : "") }, eLayer);
      var ln = el("line", { x1: s.x1, y1: s.y1, x2: s.x2, y2: s.y2, "marker-end": e.noArrow ? null : "url(#vz-arrow)", "marker-start": e.both ? "url(#vz-arrow)" : null }, g);
      if (e.label) {
        var mx = (s.x1 + s.x2) / 2, my = (s.y1 + s.y2) / 2 - 2;
        var tw = String(e.label).length * 7 + 14;
        el("rect", { "class": "elabel-bg", x: mx - tw / 2, y: my - 11, width: tw, height: 20, rx: 6 }, g);
        el("text", { "class": "elabel", x: mx, y: my + 4, "text-anchor": "middle" }, g).textContent = e.label;
      }
      eEls[e._id] = { g: g, line: ln, e: e };
      eByPair[e.from + ">" + e.to] = e; eByPair[e.to + ">" + e.from] = e;
    });

    // ---- caption + controls ----
    var cap = h("div", "vz-cap", wrap);
    var ctrl = h("div", "vz-ctrl", wrap);
    var prev = h("button", "vz-btn", ctrl, "&#9664; Prev");
    var next = h("button", "vz-btn primary", ctrl, "Next &#9654;");
    var play = h("button", "vz-btn", ctrl, "Play");
    var dots = h("div", "vz-dots", ctrl);
    var count = h("span", "vz-count", ctrl);
    var dotEls = steps.map(function (s, i) {
      var d = h("button", "vz-dot", dots); d.title = "Step " + (i + 1) + (s.title ? ": " + s.title : "");
      d.onclick = function () { stop(); go(i); }; return d;
    });

    var cur = -1, seen = {}, packets = [], timer = null, raf = null;

    function go(i) {
      if (i < 0 || i >= steps.length) return;
      cur = i; seen[i] = true;
      var s = steps[i], vis = visAt[i];
      var focus = arr(s.focus), hasFocus = focus.length > 0, fset = {};
      focus.forEach(function (id) { fset[id] = true; });
      var flows = arr(s.flow).map(function (f) { return Array.isArray(f) ? { from: f[0], to: f[1], label: f[2] } : f; });
      var flowEdge = {};
      flows.forEach(function (f) { var e = eByPair[f.from + ">" + f.to]; if (e) flowEdge[e._id] = true; });

      nodes.forEach(function (n) {
        var g = nEls[n.id];
        g.classList.toggle("off", !vis[n.id]);
        g.classList.toggle("focus", !!fset[n.id]);
        g.classList.toggle("dim", hasFocus && !fset[n.id]);
      });
      groups.forEach(function (gr) { gEls[gr.id].classList.toggle("off", !vis[gr.id]); });
      edges.forEach(function (e) {
        var o = eEls[e._id], on = vis[e._id] && vis[e.from] && vis[e.to];
        o.g.classList.toggle("off", !on);
        var hot = !!flowEdge[e._id];
        o.g.classList.toggle("hot", hot);
        o.line.setAttribute("marker-end", e.noArrow ? "" : hot ? "url(#vz-arrow-hot)" : "url(#vz-arrow)");
        o.g.classList.toggle("dim", hasFocus && !hot && !(fset[e.from] && fset[e.to]));
      });

      // badges
      bLayer.innerHTML = "";
      var badges = s.badge || {};
      Object.keys(badges).forEach(function (id) {
        var n = byId[id]; if (!n) return;
        var b = badges[id], text = typeof b === "string" ? b : b.text, tone = typeof b === "string" ? "" : b.tone;
        var below = n.kind === "cell";
        var bw = Math.max(26, String(text).length * (below ? 9 : 7.4) + 18), bhh = below ? 28 : 24;
        var bx = below ? n.x - bw / 2 : n.x + n._w / 2 - bw + 10, by = below ? n.y + n._h / 2 + 12 : n.y - n._h / 2 - 14;
        var g = el("g", { "class": "vz-badge" + (below ? " below" : ""), style: tone ? "--bc: var(--" + tone + ")" : "" }, bLayer);
        if (below) el("path", { d: "M" + (n.x - 6) + "," + (by + 1) + " L" + n.x + "," + (by - 8) + " L" + (n.x + 6) + "," + (by + 1) + " z" }, g);
        el("rect", { x: bx, y: by, width: bw, height: bhh, rx: bhh / 2 }, g);
        el("text", { x: bx + bw / 2, y: by + (below ? 19.5 : 16.5), "text-anchor": "middle" }, g).textContent = text;
      });

      // packets
      pLayer.innerHTML = ""; packets = [];
      var tempLines = [];
      flows.forEach(function (f, idx) {
        var a = byId[f.from], b = byId[f.to];
        if (!a || !b) return;
        var sg = seg(a, b);
        if (!eByPair[f.from + ">" + f.to]) {
          var tg = el("g", { "class": "vz-edge temp hot" }, pLayer);
          el("line", { x1: sg.x1, y1: sg.y1, x2: sg.x2, y2: sg.y2, "marker-end": "url(#vz-arrow-hot)" }, tg);
          tempLines.push(tg);
        }
        var pg = el("g", { "class": "vz-packet", style: f.color ? "--pc: var(--" + f.color + ", " + f.color + ")" : "" }, pLayer);
        el("circle", { r: 9, cx: 0, cy: 0 }, pg);
        var lt = f.label ? el("text", { x: 0, y: -16, "text-anchor": "middle" }, pg) : null;
        if (lt) lt.textContent = f.label;
        packets.push({ g: pg, s: sg, idx: idx });
      });
      var parallel = !!s.parallel, n = packets.length, dur = s.speed || 1300;
      var t0 = performance.now();
      cancelAnimationFrame(raf);
      function tick(now) {
        var el2 = now - t0;
        packets.forEach(function (p) {
          var t;
          if (parallel) t = (el2 % dur) / dur;
          else {
            var cycle = n * dur + 500, local = el2 % cycle - p.idx * dur;
            t = local < 0 || local > dur ? -1 : local / dur;
          }
          if (t < 0) { p.g.setAttribute("opacity", 0); return; }
          var e = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
          var x = p.s.x1 + (p.s.x2 - p.s.x1) * e, y = p.s.y1 + (p.s.y2 - p.s.y1) * e;
          p.g.setAttribute("transform", "translate(" + x + "," + y + ")");
          p.g.setAttribute("opacity", t > .92 ? (1 - t) / .08 : t < .06 ? t / .06 : 1);
        });
        if (packets.length) raf = requestAnimationFrame(tick);
      }
      if (packets.length) raf = requestAnimationFrame(tick);

      // caption
      var html = "";
      if (s.title) html += '<div class="vz-step-title">' + md(s.title) + "</div>";
      html += '<div class="vz-say">' + md(s.say || "") + "</div>";
      if (s.points && s.points.length) {
        html += '<div class="vz-points"><h4>' + esc(spec.pointsTitle || "Say this in the interview") + "</h4><ul>" +
          s.points.map(function (p) { return "<li>" + md(p) + "</li>"; }).join("") + "</ul></div>";
      }
      if (s.table && s.table.rows) {
        html += '<table class="vz-table">' + (s.table.head ? "<tr>" + s.table.head.map(function (c) { return "<th>" + md(c) + "</th>"; }).join("") + "</tr>" : "") +
          s.table.rows.map(function (r) { return "<tr>" + r.map(function (c) { return "<td>" + md(c) + "</td>"; }).join("") + "</tr>"; }).join("") + "</table>";
      }
      if (s.ask) html += '<div class="vz-ask"><b>Quick check:</b> ' + md(s.ask) + "</div>";
      cap.innerHTML = html;

      prev.disabled = i === 0;
      next.disabled = i === steps.length - 1;
      count.textContent = "Step " + (i + 1) + " / " + steps.length;
      dotEls.forEach(function (d, j) { d.classList.toggle("on", j === i); d.classList.toggle("seen", !!seen[j] && j !== i); });
      try { history.replaceState(null, "", location.pathname + location.search + "#step=" + (i + 1)); } catch (e) {}
    }

    function stop() { clearInterval(timer); timer = null; play.textContent = "Play"; }
    prev.onclick = function () { stop(); go(cur - 1); };
    next.onclick = function () { stop(); go(cur + 1); };
    play.onclick = function () {
      if (timer) return stop();
      if (cur === steps.length - 1) go(0);
      play.textContent = "Pause";
      timer = setInterval(function () { if (cur >= steps.length - 1) stop(); else go(cur + 1); }, spec.autoplayMs || 4200);
    };
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "ArrowRight") { stop(); go(cur + 1); }
      else if (ev.key === "ArrowLeft") { stop(); go(cur - 1); }
      else if (ev.key === " ") { ev.preventDefault(); play.onclick(); }
    });

    var m = /step=(\d+)/.exec(location.hash);
    go(m ? Math.min(steps.length, Math.max(1, +m[1])) - 1 : 0);
    if (spec.autoplay || qs("autoplay")) play.onclick();
  }

  window.Viz = { render: render, kinds: Object.keys(KINDS) };
})();
