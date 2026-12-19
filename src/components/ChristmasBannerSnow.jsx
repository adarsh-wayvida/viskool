"use client";

import React, { useEffect, useRef } from "react";

// Temporary Christmas banner effect (home hero only). Set to false to disable/remove after Christmas.
export const ENABLE_CHRISTMAS_BANNER_SNOW = true;

function prefersReducedMotion() {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function makeRng(seed) {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

export default function ChristmasBannerSnow() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!ENABLE_CHRISTMAS_BANNER_SNOW) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement; // banner container
    if (!parent) return;

    const reduced = prefersReducedMotion();
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const state = {
      w: 0,
      h: 0,
      dpr: 1,
      running: false,
      raf: 0,
      last: 0,
      visible: true,
      pageVisible: typeof document === "undefined" ? true : !document.hidden,
      reduced,
      particles: [],
      scatters: [],
      pile: [],
      pileCols: 0,
      maxPile: 10,
      pointerX: -9999,
      pointerY: -9999,
      pointerActive: false,
      lastPointerAt: 0,
      lastScrollY: typeof window !== "undefined" ? window.scrollY : 0,
      wind: 0,
      windTarget: 0,
      windTick: 0,
      autoBurstTimer: 2 + Math.random() * 3, // Auto burst timer
      lowPerf: false,
    };

    const getCaps = (width) => {
      const mobile = width < 640;
      const lowPerf =
        mobile ||
        (typeof navigator !== "undefined" && navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);
      const maxParticles = mobile ? (lowPerf ? 25 : 35) : (lowPerf ? 60 : 80);
      const maxPile = mobile ? 16 : 28; // visual max in px-ish units
      return { mobile, lowPerf, maxParticles, maxPile };
    };

    const makeFlake = (rng, w, h, randomY) => ({
      x: rng() * w,
      y: randomY ? rng() * h : -rng() * Math.max(40, h * 0.2) - 4,
      r: 0.8 + rng() * 2.4,
      vy: 18 + rng() * 34,
      vx: -6 + rng() * 12,
      drift: 6 + rng() * 14,
      phase: rng() * Math.PI * 2,
      alpha: 0.35 + rng() * 0.55,
    });

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      const w = Math.max(1, Math.floor(rect.width));
      const h = Math.max(1, Math.floor(rect.height));
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      state.w = w;
      state.h = h;
      state.dpr = dpr;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const caps = getCaps(w);
      state.maxPile = caps.maxPile;
      state.lowPerf = caps.lowPerf;

      const colW = 6;
      const newCols = Math.max(10, Math.ceil(w / colW));
      const oldPile = state.pile;
      const nextPile = new Array(newCols).fill(0);
      if (oldPile.length) {
        for (let i = 0; i < newCols; i++) {
          const src = oldPile[Math.min(oldPile.length - 1, Math.floor((i / newCols) * oldPile.length))];
          nextPile[i] = Math.min(state.maxPile, src);
        }
      } else {
        const rng = makeRng(12345 + w);
        for (let i = 0; i < newCols; i++) {
          const base = 4.0 + rng() * 3.0; const wave = Math.sin(i * 0.15) * 3.0 + Math.sin(i * 0.05 + 0.6) * 4.0; nextPile[i] = Math.max(2.0, Math.min(state.maxPile * 0.6, base + wave));
        }
      }
      state.pile = nextPile;
      state.pileCols = newCols;

      const target = caps.maxParticles;
      if (state.particles.length > target) state.particles.length = target;
      const rng = makeRng(777 + w * 10);
      while (state.particles.length < target) state.particles.push(makeFlake(rng, w, h, true));
    };

    const spawnScatter = (x, y, count, fullCircle = false) => {
      const n = Math.min(count, 12); // Slightly more particles for burst
      for (let i = 0; i < n; i++) {
        // Full circle math for bursts, top semi-circle for normal ground hits
        const a = fullCircle ? Math.random() * Math.PI * 2 : -Math.PI / 2 + (Math.random() - 0.5) * 1.4;
        const sp = 16 + Math.random() * 30;
        state.scatters.push({
          x: x + (Math.random() - 0.5) * 10,
          y: y + (Math.random() - 0.5) * 4,
          vx: Math.cos(a) * sp * (0.5 + Math.random() * 0.8),
          vy: Math.sin(a) * sp - Math.random() * 16,
          r: 0.7 + Math.random() * 1.6,
          alpha: 0.45 + Math.random() * 0.35,
          life: 0.9 + Math.random() * 0.6,
          age: 0,
        });
      }
      if (state.scatters.length > 70) state.scatters.splice(0, state.scatters.length - 70);
    };

    const spawnBurst = (x, y) => {
      spawnScatter(x, y, 12, true);
    };

    const pileHeightAt = (x) => {
      if (!state.pile.length) return 0;
      const colW = state.w / state.pileCols;
      const idx = Math.max(0, Math.min(state.pileCols - 1, Math.floor(x / colW)));
      return state.pile[idx] || 0;
    };

    const addToPile = (x, amount) => {
      if (!state.pile.length) return;
      const colW = state.w / state.pileCols;
      const idx = Math.max(0, Math.min(state.pileCols - 1, Math.floor(x / colW)));
      for (let o = -2; o <= 2; o++) {
        const j = idx + o;
        if (j < 0 || j >= state.pileCols) continue;
        const falloff = o === 0 ? 1 : o === -1 || o === 1 ? 0.45 : 0.18;
        state.pile[j] = Math.min(state.maxPile, state.pile[j] + amount * falloff);
      }
    };

    const disturbPile = (x, radius, strength) => {
      if (!state.pile.length) return;
      const colW = state.w / state.pileCols;
      const center = Math.floor(x / colW);
      const radCols = Math.max(2, Math.floor(radius / colW));
      for (let j = center - radCols; j <= center + radCols; j++) {
        if (j < 0 || j >= state.pileCols) continue;
        const d = Math.abs(j - center) / radCols;
        const factor = (1 - d) * strength;
        const remove = Math.min(state.pile[j], factor);
        if (remove > 0.1) {
          state.pile[j] = Math.max(0.5, state.pile[j] - remove);
          if (Math.random() < 0.35) spawnScatter((j + 0.5) * colW, state.h - state.pile[j] - 1, 1);
        }
      }
    };

    const drawPile = () => {
      const pile = state.pile;
      if (!pile.length) return;
      const colW = state.w / state.pileCols;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(0, state.h);
      for (let i = 0; i < pile.length; i++) {
        const x = i * colW;
        const y = state.h - pile[i];
        const prevY = i === 0 ? y : state.h - pile[i - 1];
        const midX = x - colW * 0.5;
        ctx.quadraticCurveTo(midX, prevY, x, y);
      }
      ctx.lineTo(state.w, state.h);
      ctx.closePath();
      const grad = ctx.createLinearGradient(0, state.h - state.maxPile, 0, state.h);
      grad.addColorStop(0, "rgba(255,255,255,0.95)");
      grad.addColorStop(1, "rgba(190,215,255,0.95)");
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.fillStyle = "rgba(15, 15, 20, 0.4)";
      ctx.fillRect(0, state.h - 3, state.w, 3);

      // soft top highlight
      ctx.beginPath();
      for (let i = 0; i < pile.length; i++) {
        const x = i * colW;
        const y = state.h - pile[i];
        if (i === 0) ctx.moveTo(x, y);
        else {
          const prevY = state.h - pile[i - 1];
          const midX = x - colW * 0.5;
          ctx.quadraticCurveTo(midX, prevY, x, y);
        }
      }
      ctx.strokeStyle = "rgba(255,255,255,0.9)";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
    };

    const renderStatic = () => {
      ctx.clearRect(0, 0, state.w, state.h);
      drawPile();
      // a few static flakes
      const rng = makeRng(42);
      const count = Math.min(18, Math.floor(state.w / 40));
      ctx.fillStyle = "rgba(255,255,255,0.7)";
      for (let i = 0; i < count; i++) {
        ctx.globalAlpha = 0.25 + rng() * 0.45;
        ctx.beginPath();
        ctx.arc(rng() * state.w, rng() * (state.h * 0.75), 0.8 + rng() * 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const frame = (ts) => {
      if (!state.running) return;
      const dt = Math.min(0.04, (ts - (state.last || ts)) / 1000);
      state.last = ts;

      ctx.clearRect(0, 0, state.w, state.h);

      // Procedural bursts
      state.autoBurstTimer -= dt;
      if (state.autoBurstTimer <= 0) {
        spawnBurst(Math.random() * state.w, state.h * 0.2 + Math.random() * (state.h * 0.6));
        state.autoBurstTimer = 3 + Math.random() * 5;
      }

      // gentle wind drift changes slowly
      state.windTick -= dt;
      if (state.windTick <= 0) {
        state.windTarget = (Math.random() - 0.5) * 10;
        state.windTick = 2 + Math.random() * 2;
      }
      state.wind += (state.windTarget - state.wind) * Math.min(1, dt * 0.5);

      // settle pile slowly after disturbances
      for (let i = 0; i < state.pile.length; i++) {
        const base = 4.0 + Math.sin(i * 0.15) * 3.0 + Math.sin(i * 0.05 + 0.6) * 4.0; const target = Math.max(2.0, Math.min(state.maxPile * 0.7, base));
        if (state.pile[i] > target) state.pile[i] += (target - state.pile[i]) * Math.min(1, dt * 0.35);
        else if (state.pile[i] < target) state.pile[i] += (target - state.pile[i]) * Math.min(1, dt * 0.08);
      }

      // pointer scatter interaction (throttled by nature of RAF + small radius)
      if (state.pointerActive) {
        const px = state.pointerX;
        const py = state.pointerY;
        const groundY = state.h - pileHeightAt(px);
        if (py > groundY - 30 && py < state.h + 10) {
          disturbPile(px, 26, 1.4);
        }
      }

      // falling flakes
      for (let i = 0; i < state.particles.length; i++) {
        const p = state.particles[i];
        p.phase += dt * 1.4;
        p.x += (p.vx + Math.sin(p.phase) * p.drift + state.wind) * dt;
        p.y += p.vy * dt;

        if (p.x < -8) p.x = state.w + 8;
        if (p.x > state.w + 8) p.x = -8;

        const ground = state.h - pileHeightAt(p.x);
        if (p.y >= ground - p.r) {
          addToPile(p.x, 0.18 + p.r * 0.04);
          // respawn at top
          p.x = Math.random() * state.w;
          p.y = -4 - Math.random() * 30;
          p.vy = 18 + Math.random() * 34;
          p.vx = -6 + Math.random() * 12;
          p.drift = 6 + Math.random() * 14;
          p.phase = Math.random() * Math.PI * 2;
          p.r = 0.8 + Math.random() * 2.4;
          p.alpha = 0.35 + Math.random() * 0.55;
        }

        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "#fff";
        ctx.fill();
      }

      // scattered particles
      for (let i = state.scatters.length - 1; i >= 0; i--) {
        const s = state.scatters[i];
        s.age += dt;
        s.vy += 55 * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.vx *= 0.99;
        const ground = state.h - pileHeightAt(s.x);
        if (s.age >= s.life || s.y >= ground - s.r) {
          if (s.y >= ground - s.r) addToPile(s.x, 0.05);
          state.scatters.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = s.alpha * (1 - s.age / s.life);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = "#fff";
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      drawPile();

      state.raf = window.requestAnimationFrame(frame);
    };

    const stop = () => {
      state.running = false;
      if (state.raf) {
        window.cancelAnimationFrame(state.raf);
        state.raf = 0;
      }
    };

    const start = () => {
      if (state.running || state.reduced) return;
      if (!state.visible || !state.pageVisible) return;
      state.running = true;
      state.last = 0;
      state.raf = window.requestAnimationFrame(frame);
    };

    const sync = () => {
      if (state.reduced) {
        stop();
        renderStatic();
        return;
      }
      if (state.visible && state.pageVisible) start();
      else stop();
    };

    resize();
    if (state.reduced) {
      renderStatic();
    } else {
      sync();
    }

    // ResizeObserver (dimensions only)
    let ro = null;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(() => {
        resize();
        if (state.reduced) renderStatic();
      });
      ro.observe(parent);
    } else {
      window.addEventListener("resize", resize);
    }

    // Visibility pause
    let io = null;
    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          state.visible = !!(entry && entry.isIntersecting);
          sync();
        },
        { threshold: 0.05 }
      );
      io.observe(parent);
    }

    const onVis = () => {
      state.pageVisible = !document.hidden;
      sync();
    };
    document.addEventListener("visibilitychange", onVis);

    const onPointerDown = (e) => {
      const rect = parent.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      spawnBurst(x, y);
    };

    // Pointer interaction (throttled). Listen on parent; canvas has pointer-events none.
    const onPointerMove = (e) => {
      const now = performance.now();
      if (now - state.lastPointerAt < 40) return; // ~25fps throttle
      state.lastPointerAt = now;
      const rect = parent.getBoundingClientRect();
      state.pointerX = e.clientX - rect.left;
      state.pointerY = e.clientY - rect.top;
      state.pointerActive = true;
    };
    const onPointerLeave = () => {
      state.pointerActive = false;
      state.pointerX = -9999;
      state.pointerY = -9999;
    };

    // Scroll disturbance (throttled, small)
    const onScroll = () => {
      const now = performance.now();
      if (now - state.lastScrollAt < 120) return;
      state.lastScrollAt = now;
      const y = window.scrollY || 0;
      const delta = Math.abs(y - state.lastScrollY);
      state.lastScrollY = y;
      if (delta < 4 || !state.visible || state.reduced) return;
      // small temporary disturbance: a few random spots
      const spots = state.lowPerf ? 2 : 4;
      for (let i = 0; i < spots; i++) {
        const x = Math.random() * state.w;
        disturbPile(x, 18, 0.6);
      }
    };

    parent.addEventListener("pointerdown", onPointerDown, { passive: true });
    parent.addEventListener("pointermove", onPointerMove, { passive: true });
    parent.addEventListener("pointerleave", onPointerLeave, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    // Reduced-motion setting changes
    let mql = null;
    const onMotionChange = () => {
      state.reduced = prefersReducedMotion();
      resize();
      sync();
    };
    if (window.matchMedia) {
      mql = window.matchMedia("(prefers-reduced-motion: reduce)");
      if (mql.addEventListener) mql.addEventListener("change", onMotionChange);
      else if (mql.addListener) mql.addListener(onMotionChange);
    }

    return () => {
      stop();
      if (ro) ro.disconnect();
      else window.removeEventListener("resize", resize);
      if (io) io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      parent.removeEventListener("pointerdown", onPointerDown);
      parent.removeEventListener("pointermove", onPointerMove);
      parent.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("scroll", onScroll);
      if (mql) {
        if (mql.removeEventListener) mql.removeEventListener("change", onMotionChange);
        else if (mql.removeListener) mql.removeListener(onMotionChange);
      }
    };
  }, []);

  if (!ENABLE_CHRISTMAS_BANNER_SNOW) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[5]"
      style={{ width: "100%", height: "100%" }}
    />
  );
}