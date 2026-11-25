/*!
 * Waqqad hero — "The Spark" · v1.0.1 · no dependencies.
 * Needs the approved motion kit loaded first: waqqad-symbol-motion.js (window.WaqqadSymbol)
 * and waqqad-symbol-motion.css. The symbol inside the hero is the supplied waqqad-symbol-live.svg.
 *
 * Behaviour
 *  0 s     the approved logo entrance starts (tiles pop, spark rises and warms, ignites at ~1.35 s, settles at ~3.3 s)
 *  0.35 s  the 45° construction grid draws out from the symbol (lines through the gaps between the tiles; done by ~3.5 s)
 *  0.95 s  eyebrow, then the headline word by word, then the lead and the buttons
 *  1.35 s  when the spark ignites, a pulse runs out through the grid
 *  3.8 s   armed: the spark ignites whenever the pointer comes within `igniteRadius` px of it
 *          (pulse again), and settles when it moves beyond `settleRadius`. Touch: tap the symbol.
 *  Reduced motion: a complete still frame; nothing moves, the spark stays a diamond.
 */
function createWaqqadHero(win) {
  "use strict";
  var doc = win.document;
  var DEFAULTS = {
    igniteRadius: 190,   // px from the spark at which it ignites
    settleRadius: 280,   // px beyond which it settles again
    armDelay: 3800,      // ms after init before the pointer can ignite it (lets the entrance finish)
    parallax: true,      // grid and symbol drift gently against the pointer
    gridOpacity: null,   // default .05 (light) / .085 (dark)
    pulseOpacity: null,  // default .16 (light) / .32 (dark)
  };
  var TILE1 = [29.49, 50], SPARK = [50, 15.35], STEP = 41.02; // symbol units (from the logo geometry)

  function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }
  function clamp01(t) { return t < 0 ? 0 : t > 1 ? 1 : t; }
  function reducedMotion() { return !!(win.matchMedia && win.matchMedia("(prefers-reduced-motion: reduce)").matches); }

  function init(root, options) {
    if (!root || root.__wqHero) return root && root.__wqHero;
    var o = {}, k;
    for (k in DEFAULTS) o[k] = DEFAULTS[k];
    for (k in options || {}) o[k] = options[k];
    var dark = root.getAttribute("data-theme") === "dark";
    var base = o.gridOpacity != null ? o.gridOpacity : dark ? 0.085 : 0.05;
    var peak = o.pulseOpacity != null ? o.pulseOpacity : dark ? 0.32 : 0.16;
    var reduce = reducedMotion();
    var Sym = win.WaqqadSymbol;

    var stage = root.querySelector(".wq-hero__stage");
    var holder = root.querySelector(".wq-hero__symbol");
    var svg = holder && holder.querySelector("svg");
    var grid = root.querySelector(".wq-hero__grid");
    var title = root.querySelector(".wq-hero__title");
    if (!svg || !grid || !title) { root.classList.add("is-ready"); return null; }

    var NS = "http://www.w3.org/2000/svg";
    var lines = [], raf = 0, t0 = 0, drawn = reduce, armed = false, lit = false, pulseAt = -1;
    var target = { x: 0, y: 0 }, cur = { x: 0, y: 0 };
    var listeners = [];
    function on(el, ev, fn, opt) { el.addEventListener(ev, fn, opt); listeners.push([el, ev, fn, opt]); }

    // ---- headline: wrap each word so it can rise in on its own (text stays real text) ----
    if (!title.querySelector(".wq-hero__word")) {
      var text = title.textContent.trim();
      title.setAttribute("aria-label", text);
      title.innerHTML = text.split(/\s+/).map(function (w) { return '<span class="wq-hero__word" aria-hidden="true">' + w + "</span>"; }).join(" ");
    }

    // ---- construction grid: 45° lines through the gaps between the tiles ----
    function buildGrid() {
      var gr = grid.getBoundingClientRect(), m = svg.getScreenCTM();
      if (!m || !gr.width) return;
      var unit = m.a, step = STEP * unit;
      var p = new DOMPoint(TILE1[0], TILE1[1]).matrixTransform(m);
      var cx = p.x - gr.left, cy = p.y - gr.top, W = gr.width, H = gr.height;
      var a0 = cx - cy + step / 2, b0 = cx + cy + step / 2;
      grid.setAttribute("viewBox", "0 0 " + W + " " + H);
      grid.style.setProperty("--wq-cx", (cx / W) * 100 + "%");
      grid.style.setProperty("--wq-cy", (cy / H) * 100 + "%");
      while (grid.firstChild) grid.removeChild(grid.firstChild);
      lines = [];
      for (var i = -40; i <= 40; i++) {
        var a = a0 + i * step, b = b0 + i * step;
        [[0, -a, W, W - a], [0, b, W, b - W]].forEach(function (c) {
          var l = doc.createElementNS(NS, "line");
          l.setAttribute("x1", c[0]); l.setAttribute("y1", c[1]); l.setAttribute("x2", c[2]); l.setAttribute("y2", c[3]);
          l.setAttribute("pathLength", "1"); l.setAttribute("stroke-dasharray", "1 1");
          l.setAttribute("stroke-dashoffset", drawn ? "0" : "1");
          l.setAttribute("opacity", String(base));
          grid.appendChild(l);
          lines.push({ el: l, d: Math.abs(i) });
        });
      }
    }

    function sparkPoint() { var m = svg.getScreenCTM(); return m ? new DOMPoint(SPARK[0], SPARK[1]).matrixTransform(m) : { x: -9999, y: -9999 }; }

    // ---- one animation loop: grid draw-in, pulse, parallax ----
    function frame(now) {
      var t = now - t0, busy = false;
      if (!drawn) {
        var all = true;
        for (var i = 0; i < lines.length; i++) {
          var L = lines[i], q = clamp01((t - 350 - L.d * 40) / 1600);
          L.el.setAttribute("stroke-dashoffset", String(1 - easeOutCubic(q)));
          if (q < 1) all = false;
        }
        drawn = all; busy = !all;
      }
      if (pulseAt >= 0) {
        var pt = now - pulseAt, done = true;
        for (var j = 0; j < lines.length; j++) {
          var e = pt - lines[j].d * 45, v = 0;
          if (e > 0 && e < 700) { v = e < 350 ? e / 350 : 1 - (e - 350) / 350; done = false; }
          else if (e <= 0) done = false;
          lines[j].el.setAttribute("opacity", String(base + (peak - base) * easeOutCubic(v)));
        }
        if (done) pulseAt = -1; else busy = true;
      }
      if (o.parallax) {
        cur.x += (target.x - cur.x) * 0.06; cur.y += (target.y - cur.y) * 0.06;
        grid.style.transform = "translate(" + (cur.x * -14).toFixed(2) + "px," + (cur.y * -10).toFixed(2) + "px)";
        holder.style.transform = "translate(" + (cur.x * 6).toFixed(2) + "px," + (cur.y * 5).toFixed(2) + "px)";
        if (Math.abs(target.x - cur.x) > 0.001 || Math.abs(target.y - cur.y) > 0.001) busy = true;
      }
      raf = busy ? win.requestAnimationFrame(frame) : 0;
    }
    function kick() { if (!raf && !reduce) raf = win.requestAnimationFrame(frame); }
    function pulse() { pulseAt = performance.now(); kick(); }

    function ignite() {
      if (reduce || !Sym || lit) return;
      Sym.ignite(svg); lit = true; pulse();
      root.dispatchEvent(new CustomEvent("wq:ignite", { bubbles: true }));
    }
    function settle() {
      if (!Sym || !lit) return;
      Sym.settle(svg); lit = false;
      root.dispatchEvent(new CustomEvent("wq:settle", { bubbles: true }));
    }

    // ---- start ----
    buildGrid();
    on(win, "resize", function () { buildGrid(); });
    if (reduce) { root.classList.add("is-ready"); return api(); }

    // stagger: eyebrow, words, lead, actions
    var reveals = root.querySelectorAll(".wq-hero__reveal"), words = title.querySelectorAll(".wq-hero__word");
    var eyebrow = root.querySelector(".wq-hero__eyebrow");
    if (eyebrow) eyebrow.style.setProperty("--wq-d", "0.95s");
    Array.prototype.forEach.call(words, function (w, i) { w.style.setProperty("--wq-d", (1.1 + i * 0.14).toFixed(2) + "s"); });
    var after = 1.85;
    Array.prototype.forEach.call(reveals, function (el) { if (el !== eyebrow) { el.style.setProperty("--wq-d", after.toFixed(2) + "s"); after += 0.2; } });
    root.classList.add("is-animating", "is-ready");

    t0 = performance.now();
    kick();
    if (Sym) Sym.entrance(svg);            // starts at once: the tiles begin at scale 0, so there is no flash
    var timers = [
      setTimeout(pulse, 1350),              // the moment the entrance ignites the spark
      setTimeout(function () { armed = true; }, o.armDelay),
    ];

    on(win, "pointermove", function (e) {
      if (e.pointerType === "touch") return;
      target.x = e.clientX / win.innerWidth - 0.5; target.y = e.clientY / win.innerHeight - 0.5; kick();
      if (!armed) return;
      var p = sparkPoint(), d = Math.hypot(e.clientX - p.x, e.clientY - p.y);
      if (!lit && d < o.igniteRadius) ignite();
      else if (lit && d > o.settleRadius) settle();
    }, { passive: true });
    on(holder, "click", function () { if (!armed) return; if (lit) settle(); else ignite(); });

    function api() {
      var h = {
        ignite: ignite,
        settle: settle,
        destroy: function () {
          listeners.forEach(function (l) { l[0].removeEventListener(l[1], l[2], l[3]); });
          (timers || []).forEach(clearTimeout);
          if (raf) win.cancelAnimationFrame(raf);
          root.__wqHero = null;
        },
      };
      root.__wqHero = h;
      return h;
    }
    return api();
  }

  function autoInit() {
    Array.prototype.forEach.call(doc.querySelectorAll("[data-wq-hero]"), function (el) { init(el); });
  }

  return { init: init, autoInit: autoInit, version: "1.0.1" };
}

let api = null;
const get = () => (api = api || createWaqqadHero(window));
export function init(root, options) { return get().init(root, options); }
export function autoInit() { return get().autoInit(); }
export default { init, autoInit, version: "1.0.1" };
