/* ARACHNE by Team OrbWeaver
   Small, dependency-free behaviour: header state, mobile menu, active nav link,
   the click-to-load video, and the hero panel animation.
   No website text lives in this file. */

(() => {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- Header border once the page scrolls ---------- */
  const header = document.querySelector(".site-header");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Mobile menu ---------- */
  const toggle = document.querySelector(".nav__toggle");
  const panel = document.getElementById("nav-links");
  const desktop = window.matchMedia("(min-width: 1100px)");

  const setMenu = (open, { focusToggle = false } = {}) => {
    toggle.setAttribute("aria-expanded", String(open));
    panel.classList.toggle("is-open", open);
    if (!open && focusToggle) toggle.focus();
  };

  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  panel.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") setMenu(false, { focusToggle: true });
  });
  desktop.addEventListener("change", () => setMenu(false));

  /* ---------- Mark the nav link for the section in view ---------- */
  const links = [...document.querySelectorAll(".nav__links a")];
  const byId = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));
  const spy = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      links.forEach((a) => a.removeAttribute("aria-current"));
      const link = byId.get(entry.target.id);
      if (link) link.setAttribute("aria-current", "true");
    }
  }, { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main > section[id]").forEach((s) => spy.observe(s));

  /* ---------- Video: loads YouTube only when the visitor presses play ---------- */
  const frame = document.querySelector(".video__frame");
  const videoId = (frame.dataset.videoId || "").trim();
  if (videoId) {
    const play = frame.querySelector(".video__play");
    frame.classList.add("has-video");
    play.hidden = false;
    play.addEventListener("click", () => {
      const iframe = document.createElement("iframe");
      iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0`;
      iframe.title = document.querySelector('[data-content="video.title"]').textContent;
      iframe.allow = "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture";
      iframe.allowFullscreen = true;
      play.replaceWith(iframe);
      iframe.focus();
    }, { once: true });
  }

  /* ---------- Photos: show an empty frame, not a broken image, if a file is missing ---------- */
  document.querySelectorAll("img[data-photo]").forEach((img) => {
    const frame = img.closest("[data-photo-frame]");
    const fail = () => frame && frame.classList.add("is-missing");
    if (img.complete && img.naturalWidth === 0) fail();
    else img.addEventListener("error", fail, { once: true });
  });

  /* ---------- Count up the debris estimate when the size scale comes into view ----------
     Reads the final number from the page itself, so editing it in index.html still works.
     The amber bar for that size band grows alongside it. Reduced motion: shown as is. */
  const counter = document.querySelector(".count");
  if (counter && !reduceMotion.matches) {
    const final = counter.textContent.trim();
    const target = parseInt(final.replace(/\D/g, ""), 10);
    const bar = counter.closest(".scale__row") && counter.closest(".scale__row").querySelector(".scale__bar");
    if (target > 0) {
      counter.style.minWidth = `${final.length}ch`;
      counter.textContent = "0";
      if (bar) bar.classList.add("is-waiting");
      const DURATION = 1400;
      const start = () => {
        const t0 = performance.now();
        if (bar) { bar.classList.remove("is-waiting"); bar.classList.add("is-growing"); }
        const step = (now) => {
          const k = Math.min(1, (now - t0) / DURATION);
          counter.textContent = k < 1 ? String(Math.round(target * (1 - Math.pow(1 - k, 4)))) : final;
          if (k < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      };
      const watch = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        watch.disconnect();
        start();
      }, { threshold: 0.5 });
      watch.observe(counter.closest(".scale") || counter);
    }
  }

  /* ---------- Hero panel: hit, waves, sensors, located ---------- */
  const svg = document.getElementById("panel");
  if (!svg) return;

  const NS = "http://www.w3.org/2000/svg";
  const make = (tag, attrs, parent) => {
    const el = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    parent.appendChild(el);
    return el;
  };

  const sensors = [...svg.querySelectorAll(".sensor")].map((el) => ({
    el, x: +el.getAttribute("cx"), y: +el.getAttribute("cy"),
  }));
  const web = svg.querySelector("#panel-web");
  const waves = svg.querySelector("#panel-waves");
  const strandsG = svg.querySelector("#panel-strands");
  const hit = svg.querySelector("#panel-hit");
  const flash = hit.querySelector(".hit__flash");
  const cross = hit.querySelector(".hit__cross");

  // The web: every sensor joined to every other sensor.
  sensors.forEach((a, i) => sensors.slice(i + 1).forEach((b) => {
    make("line", { x1: a.x, y1: a.y, x2: b.x, y2: b.y }, web);
  }));

  const rings = [0, 1, 2].map(() => make("circle", { cx: 0, cy: 0, r: 0, opacity: 0 }, waves));
  const strands = sensors.map((s) => make("line", { x1: s.x, y1: s.y, x2: s.x, y2: s.y, opacity: 0 }, strandsG));

  // Timeline, in ms, for one cycle.
  const T = { travel: 1300, ringGap: 180, strand: 450, holdEnd: 3800, fade: 600, cycle: 5400 };
  const clamp01 = (v) => Math.min(1, Math.max(0, v));
  const easeOut = (k) => 1 - Math.pow(1 - k, 3);

  let event = null;

  const newEvent = (point) => {
    let p = point;
    while (!p) {
      const c = { x: 70 + Math.random() * 260, y: 70 + Math.random() * 260 };
      if (sensors.every((s) => Math.hypot(s.x - c.x, s.y - c.y) > 48)) p = c;
    }
    const dists = sensors.map((s) => Math.hypot(s.x - p.x, s.y - p.y));
    const maxDist = Math.max(...dists);
    const speed = maxDist / T.travel; // px per ms
    const arrivals = dists.map((d) => d / speed);
    hit.setAttribute("transform", `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`);
    rings.forEach((r) => { r.setAttribute("cx", p.x); r.setAttribute("cy", p.y); });
    strands.forEach((l, i) => {
      l.setAttribute("x2", p.x); l.setAttribute("y2", p.y);
      l.setAttribute("stroke-dasharray", dists[i]);
    });
    return { p, dists, speed, arrivals, maxR: maxDist * 1.12, located: Math.max(...arrivals) + T.strand };
  };

  // Draws the frame at time t (ms since the hit).
  const render = (t) => {
    const e = event;
    const fadeOut = 1 - clamp01((t - T.holdEnd) / T.fade);

    // Impact flash
    const k = clamp01(t / 600);
    flash.setAttribute("r", (14 * (0.6 + k * 1.6)).toFixed(2));
    flash.style.opacity = (0.55 * (1 - k)).toFixed(3);
    hit.style.opacity = fadeOut.toFixed(3);

    // Waves
    rings.forEach((ring, i) => {
      const tt = t - i * T.ringGap;
      const r = Math.max(0, tt * e.speed);
      const op = tt < 0 || r > e.maxR ? 0 : 0.7 * (1 - r / e.maxR);
      ring.setAttribute("r", r.toFixed(1));
      ring.setAttribute("opacity", op.toFixed(3));
    });

    // Sensors light in the order the wave reaches them; strands run to the hit
    sensors.forEach((s, i) => {
      const reached = t >= e.arrivals[i] && fadeOut > 0;
      s.el.classList.toggle("is-lit", reached);
      const q = easeOut(clamp01((t - e.arrivals[i]) / T.strand));
      strands[i].setAttribute("stroke-dashoffset", (e.dists[i] * (1 - q)).toFixed(1));
      strands[i].setAttribute("opacity", (q > 0 ? fadeOut : 0).toFixed(3));
    });

    // Located: the crosshair settles in once every strand has arrived
    cross.style.opacity = clamp01((t - e.located) / 220).toFixed(3);
  };

  // Reduced motion: one still frame that tells the same story.
  const drawStill = () => {
    event = newEvent({ x: 248, y: 152 });
    render(event.located + 300);
    rings[0].setAttribute("r", 70); rings[0].setAttribute("opacity", 0.45);
    rings[1].setAttribute("r", 140); rings[1].setAttribute("opacity", 0.25);
    rings[2].setAttribute("opacity", 0);
  };

  let raf = 0;
  let start = 0;
  let visible = true;
  let paused = false;
  let pausedAt = 0;

  // Pause / play control (WCAG 2.2.2). Hidden when motion is reduced, since the drawing is then still.
  const toggleBtn = document.querySelector(".panel__toggle");
  const syncToggle = () => { toggleBtn.hidden = reduceMotion.matches; toggleBtn.classList.toggle("is-paused", paused); };
  toggleBtn.addEventListener("click", () => {
    paused = !paused;
    if (paused) { pausedAt = performance.now() - start; cancelAnimationFrame(raf); }
    syncToggle();
    if (!paused) run(pausedAt);
  });

  const frameLoop = (now) => {
    let t = now - start;
    if (t >= T.cycle) { event = newEvent(); start = now; t = 0; }
    render(t);
    raf = requestAnimationFrame(frameLoop);
  };

  // resumeAt: ms into the current cycle to continue from (0 starts a fresh cycle).
  const run = (resumeAt = 0) => {
    cancelAnimationFrame(raf);
    syncToggle();
    if (reduceMotion.matches) { drawStill(); return; }
    if (paused || !visible || document.hidden) return;
    if (!event) event = newEvent();
    start = performance.now() - (typeof resumeAt === "number" ? resumeAt : 0);
    raf = requestAnimationFrame(frameLoop);
  };

  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; run(); }).observe(svg);
  document.addEventListener("visibilitychange", () => run());
  reduceMotion.addEventListener("change", () => { event = null; run(); });
  run();
})();
