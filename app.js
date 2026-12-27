/* ==========================================================================
   UniDuplex — Airy Interactive Continuous-Time Visualizations
   Zero external dependencies · Pure Vanilla JS + SVG + RAF
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.UNIDUPLEX_DATA;
  const MODEL_NAME = DATA.config.modelName;
  const SVG_NS = "http://www.w3.org/2000/svg";

  function el(tag, attrs, text) {
    const node = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
    }
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function formatName(str) {
    return String(str).replace(/\{MODEL\}/g, MODEL_NAME);
  }

  document.querySelectorAll("[data-model-name]").forEach((n) => {
    n.textContent = MODEL_NAME;
  });

  const visibleMap = new Map();
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => visibleMap.set(e.target.id, e.isIntersecting)),
    { rootMargin: "120px 0px" }
  );

  /* ========================================================================
     1. Hero Live Continuous-Time Stream (Real Xiangqi Photo + Clean SVG)
     ======================================================================== */
  function initHeroLive() {
    const fig = document.getElementById("fig-hero-live");
    const svg = document.getElementById("svg-hero-stream");
    const imgEl = document.getElementById("hero-photo-img");
    if (!fig || !svg || !imgEl) return;
    io.observe(fig);

    const frames = DATA.heroFilmstrip;
    const frameTag = document.getElementById("hero-photo-frame");
    const gatePill = document.getElementById("hero-photo-gate");
    const hudRight = document.getElementById("hero-hud-right");
    const noteEl = document.getElementById("hero-stream-note");
    const monoTag = document.getElementById("hero-mono-tag");
    const playBtn = document.getElementById("hero-play-btn");
    const scrubber = document.getElementById("hero-scrubber");
    const timeReadout = document.getElementById("hero-time-readout");
    const speedBtn = document.getElementById("hero-speed-btn");

    let curIdx = 0;
    let playing = true;
    let speed = 1;
    let lastSwitch = performance.now();
    let phase = 0;

    function drawHeroSVG(f, ph) {
      svg.innerHTML = "";
      const defs = el("defs");
      const pat = el("pattern", { id: "h-hatch", width: 6, height: 6, patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)" });
      pat.appendChild(el("rect", { width: 6, height: 6, fill: "#edeae2" }));
      pat.appendChild(el("line", { x1: 0, y1: 0, x2: 0, y2: 6, stroke: "#b7b0a2", "stroke-width": 1.6 }));
      defs.appendChild(pat);

      const mk = el("marker", { id: "h-arr", viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 6, markerHeight: 6, orient: "auto" });
      mk.appendChild(el("path", { d: "M 0 1.5 L 8.5 5 L 0 8.5 z", fill: "#615c55" }));
      defs.appendChild(mk);
      svg.appendChild(defs);

      const isDeep = f.gate !== "Silent";
      const audActive = (f.gate === "Preempt" && f.frame === 235) || f.gate === "Speak";
      const pulse = 0.5 + 0.5 * Math.sin(ph * 4.0);

      // Output Gate Pill (top right: x=244..484, y=12..54)
      svg.appendChild(el("rect", {
        x: 244, y: 12, width: 240, height: 42, rx: 7,
        fill: isDeep ? "#fae9e4" : "#f4f2ec",
        stroke: isDeep ? "#cf5f33" : "#3d936a",
        "stroke-width": 1.4
      }));
      svg.appendChild(el("text", { x: 258, y: 29, "font-family": "JetBrains Mono", "font-size": 10, fill: "#615c55" },
        isDeep ? "DEEP PASS (L1 → L32)" : "FAST EXIT (L20 / 32)"));
      svg.appendChild(el("text", { x: 258, y: 45, "font-family": "JetBrains Mono", "font-size": 12.5, "font-weight": 700, fill: isDeep ? "#4f1d05" : "#34420c" },
        `${f.gate.toUpperCase()} · ${f.latMs.toFixed(1)} ms`));

      // Main Golden Backbone Block (divider strictly in lower band so title is never crossed)
      svg.appendChild(el("rect", { x: 16, y: 78, width: 280, height: 48, rx: 7, fill: "#e8c464", stroke: "#473203", "stroke-width": 1.25 }));
      svg.appendChild(el("line", { x1: 22, y1: 105, x2: 290, y2: 105, stroke: "#473203", "stroke-width": 0.7, "stroke-opacity": 0.25 }));
      svg.appendChild(el("line", { x1: 194, y1: 105, x2: 194, y2: 126, stroke: "#473203", "stroke-dasharray": "3 2.5", "stroke-width": 1.0, "stroke-opacity": 0.5 }));
      svg.appendChild(el("text", { x: 156, y: 98, "text-anchor": "middle", "font-family": "Newsreader, serif", "font-size": 18.5, "font-weight": 600, fill: "#1d1b18" }, MODEL_NAME));
      svg.appendChild(el("text", { x: 105, y: 119, "text-anchor": "middle", "font-family": "JetBrains Mono", "font-size": 9.5, fill: "#473203" }, "L1..L20"));
      svg.appendChild(el("text", { x: 245, y: 119, "text-anchor": "middle", "font-family": "JetBrains Mono", "font-size": 9.5, fill: "#473203" }, "L21..L32"));

      // Routing arrow: Fast Exit routes up-and-right into LEFT edge (x=241);
      // Deep Pass routes STRAIGHT UP into BOTTOM edge (y=57) — zero box overlap!
      if (isDeep) {
        const routeX = 264;
        svg.appendChild(el("path", {
          d: `M ${routeX} 78 L ${routeX} 57`,
          fill: "none",
          stroke: "#cf5f33",
          "stroke-width": 1.8,
          "marker-end": "url(#h-arr)"
        }));
        svg.appendChild(el("circle", { cx: routeX, cy: 75 - pulse * 13, r: 3.3, fill: "#cf5f33" }));
      } else {
        const routeX = 105;
        svg.appendChild(el("path", {
          d: `M ${routeX} 78 L ${routeX} 33 L 241 33`,
          fill: "none",
          stroke: "#3d936a",
          "stroke-width": 1.8,
          "marker-end": "url(#h-arr)"
        }));
        svg.appendChild(el("circle", { cx: routeX, cy: 75 - pulse * 38, r: 3.3, fill: "#3d936a" }));
      }

      // Right: 16 kHz Audio Gate Box
      svg.appendChild(el("rect", {
        x: 314, y: 78, width: 170, height: 48, rx: 7,
        fill: audActive ? "#ddd4ec" : "#f4f2ec",
        stroke: audActive ? "#8a6fc0" : "#ddd7ca",
        "stroke-width": audActive ? 1.6 : 1.1
      }));
      svg.appendChild(el("text", { x: 326, y: 97, "font-family": "JetBrains Mono", "font-size": 10.5, "font-weight": 600, fill: "#3b2a5e" }, "16 kHz Audio"));
      svg.appendChild(el("text", { x: 326, y: 115, "font-family": "JetBrains Mono", "font-size": 10.5, fill: audActive ? "#3b2a5e" : "#615c55" },
        audActive ? "9–10 ms Barge-In!" : "Quiet · 0/100 FPR"));

      // Hybrid attention rails (clean & airy)
      svg.appendChild(el("text", { x: 16, y: 146, "font-family": "JetBrains Mono", "font-size": 10.5, fill: "#615c55" }, "linear attention (DeltaNet · 75%)"));
      svg.appendChild(el("rect", { x: 16, y: 152, width: 468, height: 6, rx: 3, fill: "#b3cbe2", stroke: "#37649e", "stroke-width": 0.7 }));

      svg.appendChild(el("text", { x: 16, y: 176, "font-family": "JetBrains Mono", "font-size": 10.5, fill: "#615c55" }, "full attention (Tiered-KV · O(1))"));
      svg.appendChild(el("rect", { x: 16, y: 182, width: 68, height: 7, rx: 3, fill: "#c8d78f", stroke: "#3d936a", "stroke-width": 0.8 }));
      svg.appendChild(el("rect", { x: 314, y: 182, width: 170, height: 7, rx: 3, fill: "#b3cbe2", stroke: "#37649e", "stroke-width": 0.8 }));

      // Clean Token Strip (13 crisp larger tokens)
      const tokDefs = [
        { type: "pinned", lbl: "F0" }, { type: "pinned", lbl: "M" },
        { type: "evict", lbl: "" }, { type: "evict", lbl: "" }, { type: "evict", lbl: "" },
        { type: "evict", lbl: "" }, { type: "evict", lbl: "" },
        { type: "obs", lbl: "V" }, { type: "obs", lbl: "V" },
        { type: audActive ? "aud" : "obs", lbl: audActive ? "A" : "V" },
        { type: isDeep ? "act" : "reason", lbl: isDeep ? "!" : "S" },
        { type: isDeep ? "act" : "obs", lbl: isDeep ? "P" : "V" },
        { type: "next", lbl: "+" }
      ];
      const colors = {
        pinned: { f: "#c8d78f", s: "#3d936a", t: "#34420c" },
        evict:  { f: "url(#h-hatch)", s: "#b7b0a2", t: "#958f85" },
        obs:    { f: "#b3cbe2", s: "#37649e", t: "#1b3a57" },
        aud:    { f: "#ddd4ec", s: "#8a6fc0", t: "#3b2a5e" },
        reason: { f: "#c8d78f", s: "#3d936a", t: "#34420c" },
        act:    { f: "#eca07a", s: "#cf5f33", t: "#4f1d05" },
        next:   { f: "#fbfaf6", s: "#1d1b18", t: "#1d1b18", d: "3 2" }
      };
      tokDefs.forEach((tk, i) => {
        const x = 16 + i * 36.2;
        const c = colors[tk.type];
        const a = { x, y: 200, width: 30, height: 26, rx: 5, fill: c.f, stroke: c.s, "stroke-width": 1.15 };
        if (c.d) a["stroke-dasharray"] = c.d;
        svg.appendChild(el("rect", a));
        if (tk.lbl) {
          svg.appendChild(el("text", { x: x + 15, y: 217, "text-anchor": "middle", "font-family": "JetBrains Mono", "font-size": 10.5, "font-weight": 600, fill: c.t }, tk.lbl));
        }
      });
    }

    function setFrame(i) {
      curIdx = ((i % frames.length) + frames.length) % frames.length;
      const f = frames[curIdx];
      imgEl.src = f.img;
      frameTag.textContent = `Frame ${String(f.frame).padStart(4, "0")} · ${f.timeSec.toFixed(1)} s`;
      gatePill.textContent = f.gate;
      gatePill.className = `photo-pill gate-${f.gate}`;
      hudRight.innerHTML = `<strong>${f.hz.toFixed(1)} Hz</strong> &middot; KV <strong>${f.kvMb.toFixed(1)} MB</strong>`;
      noteEl.textContent = f.streamNote;
      monoTag.textContent = `${f.mode} · ${f.latMs.toFixed(1)} ms`;
      scrubber.value = String(curIdx);
      timeReadout.textContent = `${f.timeSec.toFixed(1)} s`;
      drawHeroSVG(f, phase);
    }

    playBtn.addEventListener("click", () => {
      playing = !playing;
      playBtn.innerHTML = playing ? "&#10074;&#10074;" : "&#9654;";
      lastSwitch = performance.now();
    });
    scrubber.addEventListener("input", () => {
      setFrame(Number(scrubber.value));
      lastSwitch = performance.now();
    });
    speedBtn.addEventListener("click", () => {
      speed = speed === 1 ? 0.5 : 1;
      speedBtn.textContent = speed === 1 ? "1× speed" : "0.5× speed";
    });

    function tick(now) {
      if (visibleMap.get("fig-hero-live") !== false) {
        phase = now / 1000;
        if (playing) {
          if (now - lastSwitch >= (speed === 1 ? 2400 : 4200)) {
            setFrame(curIdx + 1);
            lastSwitch = now;
          } else {
            drawHeroSVG(frames[curIdx], phase);
          }
        }
      }
      requestAnimationFrame(tick);
    }

    setFrame(0);
    requestAnimationFrame(tick);
  }

  /* ========================================================================
     2. Beat 1: Studio Figure 1 / Figure 2 Clean 2-Tab Switcher + Lightbox
     ======================================================================== */
  function initStudioFigures() {
    const tabs = document.getElementById("studio-fig-tabs");
    const img = document.getElementById("studio-fig-img");
    const plate = document.getElementById("studio-plate-btn");
    const cap = document.getElementById("studio-fig-caption");
    if (!tabs || !img) return;

    const specs = {
      fig1: {
        src: "assets/figures/fig1_motivated_timeline.png",
        alt: "Figure 1: Turn-Based vs Continuous-Time Single Backbone",
        caption: `<strong>Turn-based stacks vs. continuous-time execution.</strong> External cascades suffer 500 ms blind gaps, cold-prefill stalls, and linear <em>O</em>(<em>T</em>) KV growth. ${MODEL_NAME} runs 21&ndash;39 Hz Fast Exit, Lazy KV Backfill, 8&ndash;10 ms native audio gating, Barge-In Rollback, and flat <em>O</em>(1) Tiered-KV memory inside one GPU backbone.`
      },
      fig2: {
        src: "assets/figures/fig2_architecture.png",
        alt: "Figure 2: Three-Invariant Continuous-Time Architecture",
        caption: `<strong>Single-GPU architecture across three verifiable invariants.</strong> Vocabulary-anchored <code>CTCAudioBridge</code> and token-gated <code>AudioExpertLoRA</code> guarantee <code>0.000000</code> visual drift. Roughly 95% of calm frames exit early with idle-slack Lazy Backfill, while pinned <code>M_ep</code>, <em>W</em>=8 Tiered-KV, and Barge-In Rollback bound memory and prevent hallucination.`
      }
    };

    tabs.querySelectorAll("button").forEach((b) => {
      b.addEventListener("click", () => {
        tabs.querySelectorAll("button").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        const s = specs[b.getAttribute("data-fig")];
        img.src = s.src;
        img.alt = s.alt;
        plate.setAttribute("data-lightbox-src", s.src);
        plate.setAttribute("data-lightbox-alt", s.alt);
        cap.innerHTML = s.caption;
      });
    });

    // Lightbox
    const backdrop = document.getElementById("studio-lightbox");
    const lbImg = document.getElementById("lightbox-img");
    const closeBtn = document.getElementById("lightbox-close-btn");
    if (!backdrop || !lbImg) return;

    function open() {
      lbImg.src = plate.getAttribute("data-lightbox-src");
      lbImg.alt = plate.getAttribute("data-lightbox-alt");
      backdrop.hidden = false;
    }
    function close() { backdrop.hidden = true; lbImg.src = ""; }

    plate.addEventListener("click", open);
    plate.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
    backdrop.addEventListener("click", (e) => { if (e.target === backdrop || e.target === closeBtn) close(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !backdrop.hidden) close(); });
  }

  /* ========================================================================
     3. Beat 2: Dual-CUDA-Stream Lazy KV Backfill (Cleaner, Larger Labels)
     ======================================================================== */
  function initBackfillFigure() {
    const fig = document.getElementById("fig-backfill");
    if (!fig) return;
    io.observe(fig);

    const svg = document.getElementById("svg-backfill");
    const statAcc = document.getElementById("bf-stat-acc");
    const statFg = document.getElementById("bf-stat-fg");
    const statSp = document.getElementById("bf-stat-speedup");
    const playBtn = document.getElementById("bf-play-btn");
    const scrubber = document.getElementById("bf-scrubber");
    const timeReadout = document.getElementById("bf-time-readout");
    const speedBtn = document.getElementById("bf-speed-btn");

    let mode = "ours";
    let modelKey = "27B";
    let ctxLen = 8192;
    let playing = true;
    let speed = 1;
    let progress = 0;
    let lastTs = performance.now();

    function bind(id, attr, cb) {
      const grp = document.getElementById(id);
      grp.querySelectorAll("button").forEach((btn) => {
        btn.addEventListener("click", () => {
          grp.querySelectorAll("button").forEach((b) => b.classList.remove("active", "mode-danger", "mode-warn", "mode-good"));
          btn.classList.add("active");
          const v = btn.getAttribute(attr);
          if (id === "bf-mode-group") {
            if (v === "wo") btn.classList.add("mode-danger");
            else if (v === "recomp") btn.classList.add("mode-warn");
            else btn.classList.add("mode-good");
          }
          cb(v);
        });
      });
    }

    bind("bf-mode-group", "data-mode", (v) => { mode = v; updateStats(); render(); });
    bind("bf-model-group", "data-model", (v) => { modelKey = v; updateStats(); render(); });
    bind("bf-ctx-group", "data-ctx", (v) => { ctxLen = Number(v); updateStats(); render(); });

    playBtn.addEventListener("click", () => {
      playing = !playing;
      playBtn.innerHTML = playing ? "&#10074;&#10074;" : "&#9654;";
    });
    speedBtn.addEventListener("click", () => {
      speed = speed === 1 ? 0.25 : 1;
      speedBtn.textContent = speed === 1 ? "1× speed" : "0.25× speed";
    });
    scrubber.addEventListener("input", () => { progress = Number(scrubber.value) / 1000; render(); });

    function updateStats() {
      const m = DATA.backfillScaling[modelKey];
      const row = m.byCtx[ctxLen];
      const fgMs = mode === "recomp" ? row.fullMs : row.oursMs;
      const acc = mode === "wo" ? row.woAcc : (mode === "recomp" ? row.fullAcc : row.oursAcc);

      statAcc.className = "ora-metric " + (mode === "wo" ? "danger" : "good");
      statAcc.querySelector(".mv").textContent = `${acc.toFixed(1)}%`;
      statAcc.querySelector(".md").textContent = mode === "wo" ? "Upper attention reads empty holes" : "Exact causal parity";

      statFg.className = "ora-metric " + (mode === "recomp" && ctxLen >= 4096 ? "danger" : "");
      statFg.querySelector(".mv").textContent = `${fgMs.toFixed(1)} ms`;
      statFg.querySelector(".md").textContent = mode === "recomp"
        ? `Stalls recomputing ${ctxLen.toLocaleString()} tok`
        : `Flat O(ΔT·L) at ${ctxLen.toLocaleString()} ctx`;

      statSp.className = "ora-metric " + (mode === "ours" ? "good" : "");
      statSp.querySelector(".mv").textContent = mode === "ours" ? `${row.speedup.toFixed(2)}×` : (mode === "recomp" ? "1.00×" : "Failed");
      statSp.querySelector(".md").textContent = `${row.fullMs.toFixed(1)} → ${row.oursMs.toFixed(1)} ms (${modelKey})`;
    }

    function render() {
      const m = DATA.backfillScaling[modelKey];
      const row = m.byCtx[ctxLen];
      const Lexit = m.exitLayer;
      const Ltot = m.totalLayers;

      svg.innerHTML = "";
      const defs = el("defs");
      const holePat = el("pattern", { id: "bf-hole", width: 8, height: 8, patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)" });
      holePat.appendChild(el("rect", { width: 8, height: 8, fill: "#fae9e4" }));
      holePat.appendChild(el("line", { x1: 0, y1: 0, x2: 0, y2: 8, stroke: "#b83d1c", "stroke-width": 1.8, "stroke-opacity": 0.55 }));
      defs.appendChild(holePat);
      svg.appendChild(defs);

      const leftX = 158, rightX = 900, trackW = rightX - leftX;
      const lanes = [
        { y: 18,  h: 46, title: "Sensor Stream", sub: "RGB + 16 kHz" },
        { y: 78,  h: 64, title: "Foreground CUDA", sub: `L1..L${Lexit} + Deep` },
        { y: 156, h: 54, title: "Idle-Slack Stream", sub: `L${Lexit + 1}..L${Ltot} Backfill` },
        { y: 224, h: 74, title: "Upper-Layer KV", sub: `L${Lexit + 1}..L${Ltot} Slots` }
      ];

      lanes.forEach((ln) => {
        svg.appendChild(el("rect", { x: leftX, y: ln.y, width: trackW, height: ln.h, rx: 6, fill: "#f4f2ec", stroke: "#e7e3d9" }));
        svg.appendChild(el("text", { x: 12, y: ln.y + 22, "font-family": "JetBrains Mono", "font-size": 11.5, "font-weight": 600, fill: "#1d1b18" }, ln.title));
        svg.appendChild(el("text", { x: 12, y: ln.y + 39, "font-family": "JetBrains Mono", "font-size": 10.5, fill: "#615c55" }, ln.sub));
      });

      const ticks = [
        { id: "T0", tStart: 0.03, feEnd: 0.14, bfStart: 0.15, bfEnd: 0.25 },
        { id: "T1", tStart: 0.27, feEnd: 0.38, bfStart: 0.39, bfEnd: 0.49 },
        { id: "T2", tStart: 0.51, feEnd: 0.62, bfStart: 0.63, bfEnd: 0.72 }
      ];
      const escStart = 0.74;
      const recompScale = Math.min(0.24, Math.max(0.10, (row.fullMs / 560) * 0.24));
      const oursScale = 0.11;
      const toX = (u) => leftX + u * trackW;
      const playX = toX(progress);

      const totalMs = mode === "recomp" ? 300 + row.fullMs : 300 + row.oursMs;
      timeReadout.textContent = `${(progress * totalMs).toFixed(0)} ms`;
      scrubber.value = String(Math.round(progress * 1000));

      // Lane 1: Sensor ticks + Escalation
      ticks.forEach((tk) => {
        const x = toX(tk.tStart), w = trackW * 0.085, act = progress >= tk.tStart;
        svg.appendChild(el("rect", { x, y: 26, width: w, height: 30, rx: 5, fill: act ? "#b3cbe2" : "#e7e3d9", stroke: act ? "#37649e" : "#c6bfb2" }));
        svg.appendChild(el("text", { x: x + w / 2, y: 45, "text-anchor": "middle", "font-family": "JetBrains Mono", "font-size": 11, "font-weight": 600, fill: act ? "#1b3a57" : "#958f85" }, tk.id));
      });
      const exX = toX(escStart), escAct = progress >= escStart;
      svg.appendChild(el("rect", { x: exX, y: 26, width: trackW * 0.115, height: 30, rx: 5, fill: escAct ? "#ddd4ec" : "#e7e3d9", stroke: escAct ? "#8a6fc0" : "#c6bfb2" }));
      svg.appendChild(el("text", { x: exX + trackW * 0.0575, y: 45, "text-anchor": "middle", "font-family": "JetBrains Mono", "font-size": 10.5, "font-weight": 700, fill: escAct ? "#3b2a5e" : "#958f85" }, "ESCALATE"));

      // Lane 2: Foreground Fast Exit + Escalation
      ticks.forEach((tk) => {
        const x = toX(tk.tStart), w = toX(tk.feEnd) - x;
        const fillW = Math.max(0, Math.min(w, playX - x));
        svg.appendChild(el("rect", { x, y: 90, width: w, height: 40, rx: 5, fill: "#ece8df", stroke: "#c9c2b5" }));
        if (fillW > 0) svg.appendChild(el("rect", { x, y: 90, width: fillW, height: 40, rx: 5, fill: "#c8d78f", stroke: "#3d936a" }));
        svg.appendChild(el("text", { x: x + w / 2, y: 114, "text-anchor": "middle", "font-family": "JetBrains Mono", "font-size": 10.5, "font-weight": 600, fill: progress >= tk.tStart ? "#34420c" : "#958f85" }, `Exit L${Lexit}`));
      });

      if (mode === "wo") {
        const w = trackW * oursScale, fillW = Math.max(0, Math.min(w, playX - exX));
        svg.appendChild(el("rect", { x: exX, y: 90, width: w, height: 40, rx: 5, fill: "#fae9e4", stroke: "#b83d1c", "stroke-dasharray": "4 2.5" }));
        if (fillW > 0) svg.appendChild(el("rect", { x: exX, y: 90, width: fillW, height: 40, rx: 5, fill: "#eca07a", "fill-opacity": 0.75 }));
        svg.appendChild(el("text", { x: exX + w / 2, y: 114, "text-anchor": "middle", "font-family": "JetBrains Mono", "font-size": 10.5, "font-weight": 700, fill: "#b83d1c" }, "0% Recall"));
      } else if (mode === "recomp") {
        const w = trackW * recompScale, fillW = Math.max(0, Math.min(w, playX - exX));
        svg.appendChild(el("rect", { x: exX, y: 88, width: w, height: 44, rx: 5, fill: "#fae9e4", stroke: "#cf5f33", "stroke-width": 1.4 }));
        if (fillW > 0) svg.appendChild(el("rect", { x: exX, y: 88, width: fillW, height: 44, rx: 5, fill: "#eca07a", stroke: "#cf5f33" }));
        svg.appendChild(el("text", { x: exX + w / 2, y: 108, "text-anchor": "middle", "font-family": "JetBrains Mono", "font-size": 10.5, "font-weight": 700, fill: "#4f1d05" }, `STALL ${row.fullMs.toFixed(0)} ms`));
        svg.appendChild(el("text", { x: exX + w / 2, y: 123, "text-anchor": "middle", "font-family": "JetBrains Mono", "font-size": 9.5, fill: "#4f1d05" }, `Recompute ${ctxLen}`));
      } else {
        svg.appendChild(el("line", { x1: exX - 3, y1: 80, x2: exX - 3, y2: 210, stroke: "#b07c06", "stroke-width": 1.8, "stroke-dasharray": "4 3" }));
        const w = trackW * oursScale, fillW = Math.max(0, Math.min(w, playX - exX));
        svg.appendChild(el("rect", { x: exX + 2, y: 90, width: w, height: 40, rx: 5, fill: "#ece8df", stroke: "#3d936a" }));
        if (fillW > 0) svg.appendChild(el("rect", { x: exX + 2, y: 90, width: fillW, height: 40, rx: 5, fill: "#e8c464", stroke: "#b07c06" }));
        svg.appendChild(el("text", { x: exX + 2 + w / 2, y: 114, "text-anchor": "middle", "font-family": "JetBrains Mono", "font-size": 10.5, "font-weight": 700, fill: "#473203" }, `${row.oursMs.toFixed(0)} ms ✓`));
      }

      // Lane 3: Background Idle-Slack Stream
      if (mode === "ours") {
        ticks.forEach((tk) => {
          const x = toX(tk.bfStart), w = toX(tk.bfEnd) - x, fillW = Math.max(0, Math.min(w, playX - x));
          svg.appendChild(el("rect", { x, y: 166, width: w, height: 34, rx: 5, fill: "#ece8df", stroke: "#b07c06", "stroke-dasharray": "3 2" }));
          if (fillW > 0) svg.appendChild(el("rect", { x, y: 166, width: fillW, height: 34, rx: 5, fill: "#e8c464", stroke: "#b07c06" }));
          svg.appendChild(el("text", { x: x + w / 2, y: 187, "text-anchor": "middle", "font-family": "JetBrains Mono", "font-size": 10.5, "font-weight": 600, fill: "#473203" }, `Fill ${tk.id}`));
        });
      } else {
        svg.appendChild(el("text", { x: leftX + trackW * 0.45, y: 187, "text-anchor": "middle", "font-family": "JetBrains Mono", "font-size": 11.5, fill: "#958f85" },
          mode === "wo" ? "Background backfill disabled → upper KV stays empty" : "Idle slack unused → must recompute full prefix on escalation"));
      }

      // Lane 4: Upper-Layer KV Slots
      const slotW = 166, gap = 16, startX = leftX + 16;
      ticks.forEach((tk, idx) => {
        const sx = startX + idx * (slotW + gap);
        const lowerReady = progress >= tk.feEnd;
        const upperReady = mode === "ours"
          ? progress >= tk.bfEnd
          : (mode === "recomp" ? progress >= escStart + recompScale * 0.8 : false);

        if (upperReady) {
          svg.appendChild(el("rect", { x: sx, y: 240, width: slotW, height: 42, rx: 5, fill: mode === "ours" ? "#e8c464" : "#eca07a", stroke: mode === "ours" ? "#b07c06" : "#cf5f33" }));
          svg.appendChild(el("text", { x: sx + slotW / 2, y: 265, "text-anchor": "middle", "font-family": "JetBrains Mono", "font-size": 11, "font-weight": 600, fill: "#1d1b18" },
            mode === "ours" ? `KV(${tk.id}) backfilled ✓` : `KV(${tk.id}) recomputed`));
        } else if (lowerReady) {
          svg.appendChild(el("rect", { x: sx, y: 240, width: slotW, height: 42, rx: 5, fill: "url(#bf-hole)", stroke: "#b83d1c", "stroke-dasharray": "4 2.5", "stroke-width": 1.3 }));
          svg.appendChild(el("text", { x: sx + slotW / 2, y: 265, "text-anchor": "middle", "font-family": "JetBrains Mono", "font-size": 11, "font-weight": 700, fill: "#b83d1c" },
            mode === "ours" ? "backfilling…" : "KV HOLE"));
        } else {
          svg.appendChild(el("rect", { x: sx, y: 240, width: slotW, height: 42, rx: 5, fill: "#ece8df", stroke: "#c9c2b5" }));
          svg.appendChild(el("text", { x: sx + slotW / 2, y: 265, "text-anchor": "middle", "font-family": "JetBrains Mono", "font-size": 11, fill: "#958f85" }, "pending"));
        }
      });

      // Outcome badge on right of Lane 4
      const bx = startX + 3 * (slotW + gap), bw = rightX - bx - 12;
      const done = progress >= escStart + 0.06;
      svg.appendChild(el("rect", {
        x: bx, y: 240, width: bw, height: 42, rx: 5,
        fill: mode === "wo" && done ? "#fae9e4" : (mode === "ours" && done ? "rgba(200,215,143,0.5)" : "#fbfaf6"),
        stroke: mode === "wo" && done ? "#b83d1c" : (mode === "ours" && done ? "#3d936a" : "#ddd7ca")
      }));
      svg.appendChild(el("text", { x: bx + bw / 2, y: 265, "text-anchor": "middle", "font-family": "JetBrains Mono", "font-size": 11.5, "font-weight": 700, fill: mode === "wo" && done ? "#b83d1c" : (mode === "ours" && done ? "#34420c" : "#615c55") },
        mode === "wo" ? "0.0% Recall" : (mode === "recomp" ? `100% (${row.fullMs.toFixed(0)}ms)` : `100% · ${row.speedup.toFixed(1)}×`)));

      // Playhead
      svg.appendChild(el("line", { x1: playX, y1: 12, x2: playX, y2: 304, stroke: "#1d1b18", "stroke-width": 1.6 }));
      svg.appendChild(el("polygon", { points: `${playX - 5},8 ${playX + 5},8 ${playX},16`, fill: "#1d1b18" }));
    }

    function animate(now) {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      if (playing && visibleMap.get("fig-backfill") !== false) {
        progress = (progress + dt * 0.14 * speed) % 1;
        render();
      }
      requestAnimationFrame(animate);
    }

    updateStats();
    render();
    requestAnimationFrame(animate);
  }

  /* ========================================================================
     4. Beat 3: Clean 2-Tab Card (Tiered-KV Memory | Barge-In Rollback)
     ======================================================================== */
  function initMemoryAndRollback() {
    const fig = document.getElementById("fig-memory");
    if (!fig) return;
    io.observe(fig);

    const mainTabs = document.getElementById("mem-main-tabs");
    const panelKV = document.getElementById("panel-kv");
    const panelBI = document.getElementById("panel-bargein");
    const hudRight = document.getElementById("mem-hud-right");

    let activePanel = "kv";
    mainTabs.querySelectorAll("button").forEach((b) => {
      b.addEventListener("click", () => {
        mainTabs.querySelectorAll("button").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        activePanel = b.getAttribute("data-panel");
        panelKV.hidden = activePanel !== "kv";
        panelBI.hidden = activePanel !== "bargein";
        if (activePanel === "bargein") {
          hudRight.innerHTML = "Post-barge-in hallucination: <strong>87.5%&ndash;100% &rarr; 0.0%</strong>";
        } else {
          renderKV();
        }
      });
    });

    // --- Tab 1: Tiered-KV ---
    const svgKV = document.getElementById("svg-tiered-kv");
    const unbVal = document.getElementById("mem-unbounded-val");
    const unbBar = document.getElementById("mem-unbounded-bar");
    const tierVal = document.getElementById("mem-tiered-val");
    const tierBar = document.getElementById("mem-tiered-bar");
    const playBtn = document.getElementById("mem-play-btn");
    const scrubber = document.getElementById("mem-scrubber");
    const frameReadout = document.getElementById("mem-frame-readout");
    const ratioBadge = document.getElementById("mem-ratio-badge");
    const presetGrp = document.getElementById("mem-preset-group");

    let preset = "stress600";
    let curFrame = 600;
    let memPlaying = true;
    let lastTs = performance.now();

    function getMemStats(frame) {
      if (preset === "stress600") {
        const pts = DATA.kvScaling27B;
        if (frame >= 600) {
          const last = pts[pts.length - 1];
          return { maxF: 600, unbMb: last.unboundedMb, tierMb: last.tieredMb, ratio: last.ratio };
        }
        let p0 = pts[0], p1 = pts[pts.length - 1];
        for (let i = 0; i < pts.length - 1; i++) {
          if (frame >= pts[i].frames && frame <= pts[i + 1].frames) { p0 = pts[i]; p1 = pts[i + 1]; break; }
        }
        const t = (frame - p0.frames) / Math.max(1, p1.frames - p0.frames);
        const unbMb = p0.unboundedMb + t * (p1.unboundedMb - p0.unboundedMb);
        const tierMb = 227.75;
        return { maxF: 600, unbMb, tierMb, ratio: unbMb / tierMb };
      } else {
        const maxF = 1328;
        const tierMb = 19.9 + ((frame - 10) / (maxF - 10)) * (22.1 - 19.9);
        const unbMb = 22.1 * (1 + ((frame - 10) / (maxF - 10)) * 267);
        return { maxF, unbMb, tierMb, ratio: unbMb / tierMb };
      }
    }

    function renderKV() {
      const st = getMemStats(curFrame);
      const maxUnb = preset === "stress600" ? 4963.75 : 5922.8;
      if (activePanel === "kv") {
        hudRight.innerHTML = `frame <strong>${Math.round(curFrame)}</strong> &middot; <strong>${st.ratio.toFixed(1)}&times;</strong> smaller`;
      }
      frameReadout.textContent = `${Math.round(curFrame)} f`;
      ratioBadge.textContent = `${st.ratio.toFixed(1)}× compression`;
      scrubber.value = String(Math.round(curFrame));
      unbVal.textContent = `${st.unbMb.toFixed(1)} MB`;
      unbBar.style.width = `${Math.max(4, (st.unbMb / maxUnb) * 100).toFixed(1)}%`;
      tierVal.textContent = `${st.tierMb.toFixed(2)} MB (${st.ratio.toFixed(1)}×)`;
      tierBar.style.width = `${Math.max(2.5, (st.tierMb / maxUnb) * 100).toFixed(1)}%`;

      svgKV.innerHTML = "";
      const defs = el("defs");
      const pat = el("pattern", { id: "kv-hatch", width: 6, height: 6, patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)" });
      pat.appendChild(el("rect", { width: 6, height: 6, fill: "#f4f2ec" }));
      pat.appendChild(el("line", { x1: 0, y1: 0, x2: 0, y2: 6, stroke: "#b7b0a2", "stroke-width": 1.6 }));
      defs.appendChild(pat);
      svgKV.appendChild(defs);

      const nSlots = 22, startX = 12, slotW = 35, gap = 5, y = 34;
      const evStart = startX + 3 * (slotW + gap);
      const winStart = startX + 14 * (slotW + gap);

      svgKV.appendChild(el("text", { x: startX, y: 20, "font-family": "JetBrains Mono", "font-size": 11, "font-weight": 700, fill: "#34420c" }, "Pinned M_ep"));
      svgKV.appendChild(el("text", { x: (evStart + winStart) / 2, y: 20, "text-anchor": "middle", "font-family": "JetBrains Mono", "font-size": 11, fill: "#958f85" }, `Evicted Silent (${Math.max(0, Math.round(curFrame) - 9)})`));
      svgKV.appendChild(el("text", { x: winStart, y: 20, "font-family": "JetBrains Mono", "font-size": 11, "font-weight": 700, fill: "#1b3a57" }, "Rolling Window W=8"));

      const visEv = Math.round(Math.min(1, curFrame / st.maxF) * 11);
      for (let i = 0; i < nSlots; i++) {
        const x = startX + i * (slotW + gap);
        let fill = "#f4f2ec", stroke = "#d6d0c3", txt = "", color = "#615c55";
        if (i < 3) { fill = "#c8d78f"; stroke = "#3d936a"; txt = i === 0 ? "F0" : `R${i}`; color = "#34420c"; }
        else if (i < 14) {
          if (i - 3 < visEv) { fill = "url(#kv-hatch)"; stroke = "#b7b0a2"; txt = "×"; color = "#958f85"; }
          else { fill = "#fbfaf6"; stroke = "#e7e3d9"; txt = "·"; color = "#d6d0c3"; }
        } else {
          fill = "#b3cbe2"; stroke = "#37649e";
          txt = String(Math.max(1, Math.round(curFrame) - (7 - (i - 14))));
          color = "#1b3a57";
        }
        svgKV.appendChild(el("rect", { x, y, width: slotW, height: 42, rx: 5, fill, stroke, "stroke-width": 1.15 }));
        svgKV.appendChild(el("text", { x: x + slotW / 2, y: y + 25, "text-anchor": "middle", "font-family": "JetBrains Mono", "font-size": 10.5, "font-weight": 600, fill: color }, txt));
      }

      svgKV.appendChild(el("rect", { x: startX, y: 88, width: 3 * slotW + 2 * gap, height: 6, rx: 3, fill: "#3d936a" }));
      svgKV.appendChild(el("rect", { x: winStart, y: 88, width: 8 * slotW + 7 * gap, height: 6, rx: 3, fill: "#37649e" }));
    }

    presetGrp.querySelectorAll("button").forEach((b) => {
      b.addEventListener("click", () => {
        presetGrp.querySelectorAll("button").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        preset = b.getAttribute("data-preset");
        const maxF = preset === "stress600" ? 600 : 1328;
        scrubber.max = String(maxF);
        curFrame = maxF;
        renderKV();
      });
    });
    playBtn.addEventListener("click", () => { memPlaying = !memPlaying; playBtn.innerHTML = memPlaying ? "&#10074;&#10074;" : "&#9654;"; });
    scrubber.addEventListener("input", () => { curFrame = Number(scrubber.value); renderKV(); });

    // --- Tab 2: Interactive Barge-In Rollback ---
    const words = ["Moving", "the", "red", "horse", "to", "E5,", "and", "next", "I", "will", "capture", "the", "black", "cannon."];
    const liveBox = document.getElementById("bi-live-tokens");
    const badBox = document.getElementById("bi-kv-bad");
    const goodBox = document.getElementById("bi-kv-good");
    const probeBad = document.getElementById("bi-probe-bad");
    const probeGood = document.getElementById("bi-probe-good");
    const cursorHud = document.getElementById("bi-cursor-hud");
    const intBtn = document.getElementById("bi-interrupt-btn");
    const resetBtn = document.getElementById("bi-reset-btn");

    let tSpoken = 0, tGen = 4, interrupted = false, biTimer = 0, holdTimer = 0;

    function renderBI() {
      cursorHud.textContent = interrupted
        ? `Interrupted at token ${tSpoken} (${tGen - tSpoken} unspoken tokens in KV)`
        : `Spoken: ${tSpoken} · Decoded in KV: ${tGen} (decode leads speech)`;
      intBtn.disabled = interrupted || tSpoken < 2;

      liveBox.innerHTML = ""; badBox.innerHTML = ""; goodBox.innerHTML = "";
      words.forEach((w, i) => {
        const s = document.createElement("span");
        s.className = "u-tok" + (i < tSpoken ? " spoken" : (i < tGen ? " generated" : ""));
        s.textContent = w;
        liveBox.appendChild(s);

        if (i < tGen) {
          const b = document.createElement("span");
          b.className = "u-tok " + (i < tSpoken ? "spoken" : (interrupted ? "unspoken-poison" : "generated"));
          b.textContent = w;
          badBox.appendChild(b);

          const g = document.createElement("span");
          g.className = "u-tok " + (i < tSpoken ? "spoken" : (interrupted ? "rolled-back" : "generated"));
          g.textContent = w;
          goodBox.appendChild(g);
        }
      });

      if (interrupted) {
        const m = document.createElement("span");
        m.className = "u-tok marker";
        m.textContent = "<interrupted/>";
        goodBox.appendChild(m);
        probeBad.innerHTML = `<strong style="color:var(--danger-ink)">Hallucinates:</strong> "Yes, I already told you I would capture the black cannon."`;
        probeGood.innerHTML = `<strong style="color:var(--reason-ink)">Truthful:</strong> "No &mdash; you interrupted right after '${words.slice(0, tSpoken).join(" ")}'."`;
      } else {
        probeBad.textContent = "Click 'Interrupt Now' mid-sentence (or wait for auto-trigger at token 6).";
        probeGood.textContent = "Truncates unspoken KV tokens cleanly upon 11 ms wakeup.";
      }
    }

    function interruptNow() {
      if (interrupted) return;
      if (tGen <= tSpoken) tGen = Math.min(words.length, tSpoken + 5);
      interrupted = true; holdTimer = 0; renderBI();
    }
    function resetBI() { tSpoken = 0; tGen = 4; interrupted = false; biTimer = 0; holdTimer = 0; renderBI(); }

    intBtn.addEventListener("click", interruptNow);
    resetBtn.addEventListener("click", resetBI);

    function tick(now) {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      if (visibleMap.get("fig-memory") !== false) {
        if (activePanel === "kv" && memPlaying) {
          const maxF = preset === "stress600" ? 600 : 1328;
          curFrame += dt * (maxF / 9.0);
          if (curFrame > maxF) curFrame = 10;
          renderKV();
        } else if (activePanel === "bargein") {
          biTimer += dt;
          if (!interrupted && biTimer >= 0.45) {
            biTimer = 0;
            if (tSpoken < words.length) tSpoken++;
            tGen = Math.min(words.length, tSpoken + 5);
            if (tSpoken === 6) interruptNow();
            else if (tSpoken >= words.length) resetBI();
            else renderBI();
          } else if (interrupted) {
            holdTimer += dt;
            if (holdTimer >= 4.5) resetBI();
          }
        }
      }
      requestAnimationFrame(tick);
    }

    renderKV();
    resetBI();
    requestAnimationFrame(tick);
  }

  /* ========================================================================
     5. Beat 4: 64-Layer RMS Alignment & Native 16 kHz Audio
     ======================================================================== */
  function initRmsAndAudio() {
    const svg = document.getElementById("svg-rms-curves");
    const hud = document.getElementById("rms-hud-right");
    const gradWrap = document.getElementById("rms-grad-bars");
    const latWrap = document.getElementById("audio-lat-strip");
    const tblTabs = document.getElementById("audio-table-tabs");
    const tblWrap = document.getElementById("audio-table-container");
    if (!svg) return;

    const traces = DATA.rms27B.traces;
    const series = [
      { key: "text_embed_tokens", color: "#1d1b18", dash: "" },
      { key: "frozen_vit_visual", color: "#37649e", dash: "4 3" },
      { key: "audio_naive_text_rms", color: "#cf5f33", dash: "" },
      { key: "audio_ctc_bridge", color: "#3d936a", dash: "" }
    ];

    const W = 500, H = 245, pL = 42, pR = 14, pT = 14, pB = 28;
    const plotW = W - pL - pR, plotH = H - pT - pB, maxY = 8.2;
    const xOf = (L) => pL + (L / 64) * plotW;
    const yOf = (v) => pT + plotH - (Math.min(maxY, v) / maxY) * plotH;
    let hoverL = 64;

    function draw() {
      svg.innerHTML = "";
      [0, 2, 4, 6, 8].forEach((gv) => {
        const y = yOf(gv);
        svg.appendChild(el("line", { x1: pL, y1: y, x2: W - pR, y2: y, stroke: "#e7e3d9" }));
        svg.appendChild(el("text", { x: pL - 8, y: y + 4, "text-anchor": "end", "font-family": "JetBrains Mono", "font-size": 10.5, fill: "#958f85" }, String(gv)));
      });
      [0, 16, 32, 48, 64].forEach((gl) => {
        const x = xOf(gl);
        svg.appendChild(el("text", { x, y: H - 6, "text-anchor": "middle", "font-family": "JetBrains Mono", "font-size": 10.5, fill: "#615c55" }, `L${gl}`));
      });

      series.forEach((s) => {
        const pts = traces[s.key].map((v, i) => `${xOf(i).toFixed(1)},${yOf(v).toFixed(1)}`).join(" ");
        const a = { points: pts, fill: "none", stroke: s.color, "stroke-width": s.key === "audio_ctc_bridge" ? 2.5 : 1.9 };
        if (s.dash) a["stroke-dasharray"] = s.dash;
        svg.appendChild(el("polyline", a));
      });

      const hx = xOf(hoverL);
      svg.appendChild(el("line", { x1: hx, y1: pT, x2: hx, y2: pT + plotH, stroke: "#1d1b18", "stroke-dasharray": "3 3", "stroke-width": 1.1 }));
      series.forEach((s) => {
        svg.appendChild(el("circle", { cx: hx, cy: yOf(traces[s.key][hoverL]), r: 4, fill: s.color, stroke: "#fbfaf6", "stroke-width": 1.3 }));
      });

      const hit = el("rect", { x: pL, y: pT, width: plotW, height: plotH, fill: "transparent", style: "cursor:crosshair" });
      hit.addEventListener("mousemove", (e) => {
        const r = svg.getBoundingClientRect();
        hoverL = Math.max(0, Math.min(64, Math.round(((((e.clientX - r.left) / r.width) * W) - pL) / plotW * 64)));
        hud.innerHTML = `L${hoverL}: Text <strong>${traces.text_embed_tokens[hoverL].toFixed(2)}</strong> &middot; CTCBridge <strong>${traces.audio_ctc_bridge[hoverL].toFixed(2)}</strong> &middot; Naive <strong>${traces.audio_naive_text_rms[hoverL].toFixed(2)}</strong>`;
        draw();
      });
      svg.appendChild(hit);
    }

    // Clean Gradient Norm Bars
    DATA.rms27B.gradNorms.forEach((g) => {
      const div = document.createElement("div");
      div.innerHTML = `
        <div class="bar-row-head"><span>${g.label}</span><strong style="color:${g.color}">${g.grad.toFixed(1)}</strong></div>
        <div class="bar-track" style="height:11px"><div class="bar-fill" style="width:${Math.max(5, (g.grad / 780) * 100).toFixed(1)}%;background:${g.color}"></div></div>
      `;
      gradWrap.appendChild(div);
    });

    // Clean Audio Gate Latency Bars (0.5 s chunk GPU p50)
    [
      { name: `${MODEL_NAME}-27B Native Wakeup`, ms: 8.43, color: "#37649e" },
      { name: `${MODEL_NAME}-9B Native Wakeup`, ms: 8.46, color: "#3d936a" },
      { name: "Whisper-v3-turbo ASR", ms: 35.93, color: "#cf5f33" },
      { name: "Qwen3-Omni-30B-A3B (1-tok)", ms: 66.28, color: "#9b5a3c" },
      { name: "Qwen3-ASR-1.7B ASR", ms: 68.94, color: "#8c3b2b" }
    ].forEach((it) => {
      const div = document.createElement("div");
      div.innerHTML = `
        <div class="bar-row-head"><span>${it.name}</span><strong style="color:${it.color}">${it.ms.toFixed(2)} ms</strong></div>
        <div class="bar-track" style="height:10px"><div class="bar-fill" style="width:${((it.ms / 72) * 100).toFixed(1)}%;background:${it.color}"></div></div>
      `;
      latWrap.appendChild(div);
    });

    function renderTable(tab) {
      if (tab === "main") {
        tblWrap.innerHTML = `<table class="ed-table"><thead><tr>
          <th>System</th><th class="num">Gate / ASR↓</th><th class="num">VRAM↓</th><th class="num">EN Cln↓</th><th class="num">ZH Cln↓</th>
          <th class="num">EN Rob Cln↑</th><th class="num">EN 10dB↑</th><th class="num">ZH Rob 10dB</th><th class="num">ZH XQ Cln</th><th class="num">ZH XQ 10dB</th><th class="num">Noise FPR</th><th class="num">Vis. Drift</th>
        </tr></thead><tbody>` + DATA.audioMainTable.map((r) => {
          const b = r.best || {};
          return `<tr class="${r.highlight ? "is-highlight" : ""}">
            <td>${formatName(r.system)}</td>
            <td class="num ${b.gateMs ? "best-val" : ""}">${r.gateMs ? r.gateMs.toFixed(2) + " ms" : "—"}</td>
            <td class="num ${b.vramGb ? "best-val" : ""}">${r.vramGb.toFixed(2)} GB</td>
            <td class="num ${b.enCleanWer ? "best-val" : ""}">${r.enCleanWer}</td>
            <td class="num ${b.zhCleanCer ? "best-val" : ""}">${r.zhCleanCer}</td>
            <td class="num ${b.enRobotClean ? "best-val" : ""}">${r.enRobotClean}</td>
            <td class="num ${b.enRobot10dB ? "best-val" : ""}">${r.enRobot10dB}</td>
            <td class="num ${b.zhRobot10dB ? "best-val" : ""}">${r.zhRobot10dB}</td>
            <td class="num ${b.zhXqClean ? "best-val" : ""}">${r.zhXqClean}</td>
            <td class="num ${b.zhXq10dB ? "best-val" : ""}">${r.zhXq10dB}</td>
            <td class="num">${r.noiseFpr}</td>
            <td class="num ${b.visDrift ? "best-val" : ""}">${r.visDrift}</td>
          </tr>`;
        }).join("") + `</tbody></table>`;
      } else {
        tblWrap.innerHTML = `<table class="ed-table"><thead><tr>
          <th>Audio Bridge Variant (27B + 648M Encoder)</th><th class="num">EN Clean↓</th><th class="num">ZH Clean↓</th><th class="num">ZH 5dB↓</th><th class="num">Robot F1↑</th><th class="num">Gain</th>
        </tr></thead><tbody>` + DATA.audioBridgeAblation.map((r) => {
          const b = r.best || {};
          return `<tr class="${r.highlight ? "is-highlight" : ""}">
            <td>${r.name}</td>
            <td class="num ${b.enClean ? "best-val" : ""}">${r.enClean}</td>
            <td class="num ${b.zhClean ? "best-val" : ""}">${r.zhClean}</td>
            <td class="num ${b.zh5dB ? "best-val" : ""}">${r.zh5dB}</td>
            <td class="num ${b.robotF1 ? "best-val" : ""}">${r.robotF1 !== null ? r.robotF1.toFixed(2) + "%" : "—"}</td>
            <td class="num">${r.delta}</td>
          </tr>`;
        }).join("") + `</tbody></table>`;
      }
    }

    tblTabs.querySelectorAll("button").forEach((b) => {
      b.addEventListener("click", () => {
        tblTabs.querySelectorAll("button").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        renderTable(b.getAttribute("data-tab"));
      });
    });

    draw();
    renderTable("main");
  }

  /* ========================================================================
     6. Beat 5: Asymmetric Dynamic Depth & Precision Scaling Drawer
     ======================================================================== */
  function initDepthAndScaling() {
    const svg = document.getElementById("svg-depth-pareto");
    const inspector = document.getElementById("depth-inspector");
    const tauGrp = document.getElementById("depth-tau-group");
    const loopTabs = document.getElementById("loop-regime-tabs");
    const loopTitle = document.getElementById("loop-detail-title");
    const loopDelta = document.getElementById("loop-detail-delta");
    const loopBars = document.getElementById("loop-pass-bars");
    const loopVerdict = document.getElementById("loop-detail-verdict");
    if (!svg) return;

    let tauKey = "tau050";
    let sel = { model: "27B", depth: "L32", isNative: false };

    const W = 490, H = 264, pL = 44, pR = 18, pT = 16, pB = 34;
    const plotW = W - pL - pR, plotH = H - pT - pB;
    const xOf = (hz) => pL + ((hz - 8) / (95 - 8)) * plotW;
    const yOf = (f1) => pT + plotH - ((f1 - 40) / (88 - 40)) * plotH;

    function star(cx, cy, r) {
      const pts = [];
      for (let i = 0; i < 10; i++) {
        const a = (Math.PI / 5) * i - Math.PI / 2;
        const rad = i % 2 === 0 ? r : r * 0.45;
        pts.push(`${(cx + Math.cos(a) * rad).toFixed(1)},${(cy + Math.sin(a) * rad).toFixed(1)}`);
      }
      return el("polygon", { points: pts.join(" "), fill: "#e8c464", stroke: "#473203", "stroke-width": 1.3, style: "cursor:pointer" });
    }

    function updateReadout() {
      const ds = DATA.depthSweep3Seed[sel.model];
      if (sel.isNative) {
        const n = ds.native, m = n[tauKey];
        inspector.innerHTML = `<span><strong>★ Native ${sel.model} ${n.depth}</strong> (${n.hz.toFixed(1)} Hz)</span><span>F1 <strong>${m.f1.toFixed(2)}%</strong> · FPR ${m.fpr.toFixed(2)}%</span>`;
      } else {
        const pt = ds.points.find((p) => p.depth === sel.depth) || ds.points[2];
        const m = pt[tauKey], full = ds.points[ds.points.length - 1];
        const diff = m.f1 - full[tauKey].f1;
        inspector.innerHTML = `<span><strong>${sel.model} ${pt.depth}</strong> (${pt.hz.toFixed(1)} Hz · ${(full.ms / pt.ms).toFixed(1)}×)</span><span>F1 <strong>${m.f1.toFixed(1)} ± ${m.std.toFixed(1)}%</strong> (${diff >= 0 ? "+" : ""}${diff.toFixed(1)} pp)</span>`;
      }
    }

    function drawPareto() {
      svg.innerHTML = "";
      [45, 60, 75, 85].forEach((gf) => {
        const y = yOf(gf);
        svg.appendChild(el("line", { x1: pL, y1: y, x2: W - pR, y2: y, stroke: "#e7e3d9" }));
        svg.appendChild(el("text", { x: pL - 7, y: y + 4, "text-anchor": "end", "font-family": "JetBrains Mono", "font-size": 10.5, fill: "#958f85" }, `${gf}%`));
      });
      [15, 35, 60, 90].forEach((gh) => {
        const x = xOf(gh);
        svg.appendChild(el("text", { x, y: H - 14, "text-anchor": "middle", "font-family": "JetBrains Mono", "font-size": 10.5, fill: "#615c55" }, `${gh} Hz`));
      });

      const styles = { "9B": { s: "#37649e", f: "#b3cbe2" }, "27B": { s: "#cf5f33", f: "#eca07a" } };
      ["9B", "27B"].forEach((mk) => {
        const ds = DATA.depthSweep3Seed[mk], st = styles[mk];
        svg.appendChild(el("polyline", { points: ds.points.map((p) => `${xOf(p.hz).toFixed(1)},${yOf(p[tauKey].f1).toFixed(1)}`).join(" "), fill: "none", stroke: st.s, "stroke-width": 2.2 }));
        ds.points.forEach((p) => {
          const cx = xOf(p.hz), cy = yOf(p[tauKey].f1);
          svg.appendChild(el("line", { x1: cx, y1: yOf(p[tauKey].f1 + p[tauKey].std), x2: cx, y2: yOf(p[tauKey].f1 - p[tauKey].std), stroke: st.s, "stroke-width": 1.3 }));
          const isSel = !sel.isNative && sel.model === mk && sel.depth === p.depth;
          const c = el("circle", { cx, cy, r: isSel ? 6.5 : 4.8, fill: isSel ? st.s : st.f, stroke: st.s, "stroke-width": 1.8, style: "cursor:pointer" });
          c.addEventListener("click", () => { sel = { model: mk, depth: p.depth, isNative: false }; drawPareto(); updateReadout(); });
          svg.appendChild(c);
          if (p.chosen || p.full) {
            svg.appendChild(el("text", { x: cx, y: cy + (mk === "27B" && p.depth === "L32" ? 17 : -10), "text-anchor": "middle", "font-family": "JetBrains Mono", "font-size": 10, "font-weight": 600, fill: st.s }, `${mk} ${p.depth}`));
          }
        });
        const nat = ds.native;
        const stEl = star(xOf(nat.hz), yOf(nat[tauKey].f1), 8);
        stEl.addEventListener("click", () => { sel = { model: mk, depth: nat.depth, isNative: true }; drawPareto(); updateReadout(); });
        svg.appendChild(stEl);
      });
    }

    tauGrp.querySelectorAll("button").forEach((b) => {
      b.addEventListener("click", () => {
        tauGrp.querySelectorAll("button").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        tauKey = b.getAttribute("data-tau");
        drawPareto(); updateReadout();
      });
    });

    // Upward Looping (show 3 crisp key regimes on one clean row)
    const keyRegimes = ["clean_kl", "unaligned", "cot"];
    const shortNames = { clean_kl: "Clean KL", unaligned: "Unaligned", cot: "<think> CoT" };
    let curReg = "clean_kl";

    function renderLoop(id) {
      curReg = id;
      const reg = DATA.upwardLoopAblation.find((r) => r.id === id);
      loopTabs.querySelectorAll("button").forEach((b) => b.classList.toggle("active", b.getAttribute("data-id") === id));
      loopTitle.textContent = reg.title;
      loopDelta.textContent = reg.deltaText;
      loopDelta.style.color = reg.highlight ? "#3d936a" : "#cf5f33";
      loopVerdict.textContent = reg.verdict;
      loopBars.innerHTML = "";
      reg.passes.forEach((p, idx) => {
        const isPeak = reg.highlight && idx === 1;
        const col = isPeak ? "#3d936a" : (reg.tone === "act" ? "#e07f52" : "#8db1d4");
        const div = document.createElement("div");
        div.innerHTML = `
          <div class="bar-row-head"><strong>${p.k}</strong><strong>${p.ast.toFixed(1)}% AST</strong></div>
          <div class="bar-track" style="height:14px"><div class="bar-fill" style="width:${Math.min(100, p.ast).toFixed(1)}%;background:${col}"></div></div>
        `;
        loopBars.appendChild(div);
      });
    }

    keyRegimes.forEach((id) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "seg-btn" + (id === curReg ? " active" : "");
      b.setAttribute("data-id", id);
      b.textContent = shortNames[id];
      b.addEventListener("click", () => renderLoop(id));
      loopTabs.appendChild(b);
    });

    // Precision Pareto Table inside collapsible drawer
    const rpGrp = document.getElementById("rp-toggle-group");
    const paretoWrap = document.getElementById("pareto-table-container");
    function renderPareto(rpKey) {
      paretoWrap.innerHTML = `<table class="ed-table"><thead><tr>
        <th>Model &amp; Precision</th><th class="num">VRAM</th><th class="num">Fast Exit</th><th class="num">AST Valid↑</th><th class="num">SoM Valid↑</th><th class="num">Trunc.↓</th><th class="num">Avg Tok</th>
      </tr></thead><tbody>` + DATA.precisionPareto.map((r) => {
        const d = r[rpKey];
        return `<tr class="${r.highlight ? "is-highlight" : ""}">
          <td>${r.model}</td><td class="num">${r.vram.toFixed(2)} GB</td><td class="num">${r.hz.toFixed(1)} Hz</td>
          <td class="num ${d.ast >= 98 ? "best-val" : ""}">${d.ast.toFixed(2)}%</td><td class="num">${d.som.toFixed(2)}%</td>
          <td class="num">${d.trunc.toFixed(2)}%</td><td class="num">${d.avgTok.toFixed(1)}</td>
        </tr>`;
      }).join("") + `</tbody></table>`;
    }
    rpGrp.querySelectorAll("button").forEach((b) => {
      b.addEventListener("click", () => {
        rpGrp.querySelectorAll("button").forEach((x) => x.classList.remove("active", "mode-good"));
        b.classList.add("active");
        const k = b.getAttribute("data-rp");
        if (k === "rp105") b.classList.add("mode-good");
        renderPareto(k);
      });
    });

    drawPareto();
    updateReadout();
    renderLoop(curReg);
    renderPareto("rp105");
  }

  /* ========================================================================
     7. Copy BibTeX
     ======================================================================== */
  function initBibtex() {
    const btn = document.getElementById("copy-bibtex-btn");
    const pre = document.getElementById("bibtex-code");
    if (!btn || !pre) return;
    btn.addEventListener("click", () => {
      navigator.clipboard.writeText(pre.textContent).then(() => {
        btn.textContent = "Copied!";
        setTimeout(() => (btn.textContent = "Copy"), 1600);
      }).catch(() => {});
    });
  }

  /* ========================================================================
     8. Real-Robot Demo Video Mutual-Pause Guard
     ======================================================================== */
  function initDemoVideos() {
    const vids = Array.from(document.querySelectorAll(".hero-video-wrap video, .demo-video-wrap video"));
    vids.forEach((v) => {
      v.addEventListener("play", () => {
        vids.forEach((other) => {
          if (other !== v && !other.paused) other.pause();
        });
      });
    });
  }

  initHeroLive();
  initDemoVideos();
  initStudioFigures();
  initBackfillFigure();
  initMemoryAndRollback();
  initRmsAndAudio();
  initDepthAndScaling();
  initBibtex();
})();
