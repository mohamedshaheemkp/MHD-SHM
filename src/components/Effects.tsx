"use client";

import { useEffect, useRef, useState } from "react";

/* ==========================================================================
   1. Grain — Subtle static SVG fractalNoise overlay (respects reduced motion)
   ========================================================================== */
export function Grain({
  opacity = 0.06,
  size = 200,
  frequency = 0.85,
}: {
  opacity?: number;
  size?: number;
  frequency?: number;
}) {
  const k = 3;
  const turbulence = `<feTurbulence type='fractalNoise' baseFrequency='${frequency}' numOctaves='3' seed='7' stitchTiles='stitch'/>`;
  const svg =
    `<svg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}'>` +
    `<filter id='l' color-interpolation-filters='sRGB'>${turbulence}` +
    `<feColorMatrix type='matrix' values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  ${k} 0 0 0 ${-k / 2}'/></filter>` +
    `<filter id='d' color-interpolation-filters='sRGB'>${turbulence}` +
    `<feColorMatrix type='matrix' values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  ${-k} 0 0 0 ${k / 2}'/></filter>` +
    `<rect width='100%' height='100%' filter='url(#d)'/><rect width='100%' height='100%' filter='url(#l)'/></svg>`;
  const bg = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: bg,
          backgroundSize: `${size}px ${size}px`,
          opacity,
        }}
      />
    </div>
  );
}

/* ==========================================================================
   2. CursorTrail — Disabled on touch/coarse pointers and reduced motion
   ========================================================================== */
type TrailPoint = { x: number; y: number; t: number };

export function CursorTrail({
  color = "#FF5226",
  thickness = 1.75,
  length = 300,
  opacity = 0.55,
}: {
  color?: string;
  thickness?: number;
  length?: number;
  opacity?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!finePointer || reduced) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const points: TrailPoint[] = [];
    let raf = 0;
    let running = false;
    let w = 0;
    let h = 0;

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
    };

    const draw = () => {
      const now = performance.now();
      while (points.length && now - points[0].t > length) points.shift();
      ctx.clearRect(0, 0, w, h);
      const n = points.length;
      if (n > 2) {
        ctx.strokeStyle = color;
        for (let i = 1; i < n - 1; i++) {
          const age = 1 - (now - points[i].t) / length;
          const k = Math.max(0, Math.min(1, age));
          const p0 = points[i - 1];
          const p1 = points[i];
          const p2 = points[i + 1];
          ctx.globalAlpha = opacity * k * k;
          ctx.lineWidth = Math.max(0.35, thickness * k);
          ctx.beginPath();
          ctx.moveTo((p0.x + p1.x) / 2, (p0.y + p1.y) / 2);
          ctx.quadraticCurveTo(p1.x, p1.y, (p1.x + p2.x) / 2, (p1.y + p2.y) / 2);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
      }
      if (points.length > 0) {
        raf = requestAnimationFrame(draw);
      } else {
        running = false;
      }
    };

    const add = (x: number, y: number, t: number) => {
      const last = points[points.length - 1];
      if (last && Math.abs(last.x - x) + Math.abs(last.y - y) < 1.5) return;
      points.push({ x, y, t });
      if (points.length > 80) points.shift();
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") {
        return;
      }
      const events =
        typeof e.getCoalescedEvents === "function" ? e.getCoalescedEvents() : [];
      if (events.length > 1) {
        for (const ev of events) add(ev.clientX, ev.clientY, performance.now());
      } else {
        add(e.clientX, e.clientY, performance.now());
      }
      if (!running) {
        running = true;
        raf = requestAnimationFrame(draw);
      }
    };

    const onLeave = () => {
      points.length = 0;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [color, thickness, length, opacity]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50">
      <canvas
        ref={canvasRef}
        className="block h-[100dvh] w-full pointer-events-none"
      />
    </div>
  );
}

/* ==========================================================================
   3. ParticleWordmark — Static on touch/mobile & prefers-reduced-motion
   ========================================================================== */
type RGB = [number, number, number];

function fadeAlpha(t: number): number {
  if (t <= 0.18) return 0;
  if (t <= 0.55) return ((t - 0.18) / 0.37) * 0.35;
  return 0.35 + ((t - 0.55) / 0.45) * 0.65;
}

function resolveRgb(el: HTMLElement, value: string, fallback: RGB): RGB {
  const probe = document.createElement("span");
  probe.style.color = value;
  probe.style.display = "none";
  el.appendChild(probe);
  const computed = getComputedStyle(probe).color;
  el.removeChild(probe);
  const m = computed.match(/[\d.]+/g);
  if (!m || m.length < 3) return fallback;
  return [Number(m[0]), Number(m[1]), Number(m[2])];
}

export function ParticleWordmark({
  text,
  color = "#F2EFE9",
  hoverColor = "#FF5226",
  gap = 4,
  dotSize = 0.62,
  radius = 110,
  force = 6,
  fade = true,
  assemble = true,
  twinkle = true,
}: {
  text: string;
  color?: string;
  hoverColor?: string;
  gap?: number;
  dotSize?: number;
  radius?: number;
  force?: number;
  fade?: boolean;
  assemble?: boolean;
  twinkle?: boolean;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const interactiveRef = useRef(false);
  const pointerHandlerRef = useRef<
    ((x: number, y: number, active: boolean) => void) | null
  >(null);
  const [ratio, setRatio] = useState(0.16);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;
    const animate = !reduced && finePointer;
    interactiveRef.current = animate;

    const computedFont =
      getComputedStyle(document.body).getPropertyValue("--font-display").trim() ||
      "Instrument Serif";
    const fontFamily =
      computedFont.split(",")[0]?.replace(/['"]/g, "").trim() ||
      "Instrument Serif";

    const baseColor = resolveRgb(wrap, color, [242, 239, 233]);
    const accentColor = resolveRgb(wrap, hoverColor, [255, 82, 38]);

    let cancelled = false;
    let lastWidth = 0;
    let ro: ResizeObserver | null = null;
    let io: IntersectionObserver | null = null;
    let raf = 0;
    let running = false;

    const HEAT_LEVELS = 4;
    const ALPHA_LEVELS = 10;
    const buckets = HEAT_LEVELS * ALPHA_LEVELS;
    const counts = new Int32Array(buckets + 1);
    const mouse = { x: -9999, y: -9999, active: false };

    let W = 0;
    let H = 0;
    let n = 0;
    let hx = new Float32Array(0);
    let hy = new Float32Array(0);
    let px = new Float32Array(0);
    let py = new Float32Array(0);
    let vx = new Float32Array(0);
    let vy = new Float32Array(0);
    let base = new Float32Array(0);
    let heat = new Float32Array(0);
    let phase = new Float32Array(0);
    let delay = new Float32Array(0);
    let bucket = new Int16Array(0);
    let order = new Int32Array(0);
    let currentGap = gap;
    let assembled = !assemble || !animate;
    let assembleStart = -1;

    const draw = (t: number) => {
      ctx.clearRect(0, 0, W, H);
      if (n === 0) return;
      const since = assembleStart < 0 ? (assembled ? 99 : 0) : t - assembleStart;
      counts.fill(0);
      for (let i = 0; i < n; i++) {
        let a = base[i];
        if (twinkle && animate) {
          a *= 0.82 + 0.18 * Math.sin(t * 1.6 + phase[i]);
        }
        if (!assembled) {
          a *= Math.min(1, Math.max(0, (since - delay[i]) / 0.6));
        }
        const h = heat[i];
        a = Math.max(a, h * 0.95);
        const aq = Math.round(a * (ALPHA_LEVELS - 1));
        if (aq <= 0) {
          bucket[i] = buckets;
        } else {
          const hq = Math.min(
            HEAT_LEVELS - 1,
            Math.round(h * (HEAT_LEVELS - 1)),
          );
          bucket[i] = hq * ALPHA_LEVELS + aq;
        }
        counts[bucket[i]]++;
      }
      let sum = 0;
      const starts = new Int32Array(buckets + 1);
      for (let b = 0; b <= buckets; b++) {
        starts[b] = sum;
        sum += counts[b];
      }
      const cursor = starts.slice();
      for (let i = 0; i < n; i++) order[cursor[bucket[i]]++] = i;
      const [r0, g0, b0] = baseColor;
      const [r1, g1, b1] = accentColor;
      for (let b = 0; b < buckets; b++) {
        const c = counts[b];
        if (c === 0) continue;
        const hq = Math.floor(b / ALPHA_LEVELS);
        const aq = b % ALPHA_LEVELS;
        const mix = hq / (HEAT_LEVELS - 1);
        const r = Math.round(r0 + (r1 - r0) * mix);
        const g = Math.round(g0 + (g1 - g0) * mix);
        const bl = Math.round(b0 + (b1 - b0) * mix);
        const rad = (currentGap * dotSize * (1 + mix * 0.45)) / 2;
        ctx.fillStyle = `rgba(${r}, ${g}, ${bl}, ${aq / (ALPHA_LEVELS - 1)})`;
        ctx.beginPath();
        for (let j = starts[b]; j < starts[b] + c; j++) {
          const i = order[j];
          ctx.moveTo(px[i] + rad, py[i]);
          ctx.arc(px[i], py[i], rad, 0, Math.PI * 2);
        }
        ctx.fill();
      }
    };

    const build = (width: number): number => {
      W = Math.max(1, width);
      currentGap = W < 600 ? Math.max(2.5, gap * 0.75) : gap;
      const pad = currentGap;
      const off = document.createElement("canvas");
      const o = off.getContext("2d", { willReadFrequently: true });
      if (!o) return 0.16;

      const fontStr = (sz: number) => `400 ${sz}px "${fontFamily}", Georgia, serif`;
      o.font = fontStr(100);
      const ls = -0.025;
      if ("letterSpacing" in o) {
        (o as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing =
          `${ls * 100}px`;
      }
      const m = o.measureText(text);
      const inkW100 =
        m.actualBoundingBoxLeft + m.actualBoundingBoxRight || m.width;
      const fs = (100 * (W - pad * 2)) / inkW100;
      const k = fs / 100;
      const ascent = m.actualBoundingBoxAscent * k;
      const descent = m.actualBoundingBoxDescent * k;
      H = Math.ceil(ascent + descent + pad * 2);

      off.width = Math.ceil(W);
      off.height = H;
      o.font = fontStr(fs);
      if ("letterSpacing" in o) {
        (o as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing =
          `${ls * fs}px`;
      }
      o.fillStyle = "#fff";
      o.textBaseline = "alphabetic";
      o.fillText(text, pad + m.actualBoundingBoxLeft * k, pad + ascent);

      const data = o.getImageData(0, 0, off.width, off.height).data;
      const inkTop = pad;
      const inkBottom = pad + ascent + descent;
      const xs: number[] = [];
      const ys: number[] = [];
      const as: number[] = [];
      for (let y = currentGap / 2; y < H; y += currentGap) {
        for (let xx = currentGap / 2; xx < W; xx += currentGap) {
          const idx = ((y | 0) * off.width + (xx | 0)) * 4 + 3;
          if (data[idx] > 110) {
            xs.push(xx);
            ys.push(y);
            const t = (inkBottom - y) / (inkBottom - inkTop);
            as.push(fade ? fadeAlpha(Math.min(1, Math.max(0, t))) : 1);
          }
        }
      }

      n = xs.length;
      hx = Float32Array.from(xs);
      hy = Float32Array.from(ys);
      base = Float32Array.from(as);
      px = new Float32Array(n);
      py = new Float32Array(n);
      vx = new Float32Array(n);
      vy = new Float32Array(n);
      heat = new Float32Array(n);
      phase = new Float32Array(n);
      delay = new Float32Array(n);
      bucket = new Int16Array(n);
      order = new Int32Array(n);
      for (let i = 0; i < n; i++) {
        phase[i] = Math.random() * Math.PI * 2;
        delay[i] = (hx[i] / W) * 0.7 + Math.random() * 0.35;
        if (assembled) {
          px[i] = hx[i];
          py[i] = hy[i];
        } else {
          px[i] = hx[i] + (Math.random() - 0.5) * W * 0.35;
          py[i] = H + Math.random() * H * 0.9;
        }
      }

      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(0);
      return H / W;
    };

    const step = (time: number) => {
      const t = time / 1000;
      if (!assembled && assembleStart < 0) assembleStart = t;
      const since = assembleStart < 0 ? 99 : t - assembleStart;
      const R2 = radius * radius;
      let settled = true;
      for (let i = 0; i < n; i++) {
        if (!assembled && since < delay[i]) continue;
        let ax = (hx[i] - px[i]) * 0.055;
        let ay = (hy[i] - py[i]) * 0.055;
        if (mouse.active) {
          const dx = px[i] - mouse.x;
          const dy = py[i] - mouse.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < R2 && d2 > 0.01) {
            const d = Math.sqrt(d2);
            const f = (1 - d / radius) * (1 - d / radius) * force;
            ax += (dx / d) * f;
            ay += (dy / d) * f;
            heat[i] = Math.min(1, heat[i] + 0.25);
          }
        }
        vx[i] = (vx[i] + ax) * 0.84;
        vy[i] = (vy[i] + ay) * 0.84;
        px[i] += vx[i];
        py[i] += vy[i];
        heat[i] *= 0.955;
        if (Math.abs(vx[i]) + Math.abs(vy[i]) > 0.02 || heat[i] > 0.02) {
          settled = false;
        }
      }
      if (!assembled && since > 1.05 + 1.2) assembled = true;
      draw(t);
      return settled && assembled;
    };

    const loop = (time: number) => {
      if (!running) return;
      const idle = step(time);
      if (idle && !twinkle && !mouse.active) {
        running = false;
        return;
      }
      raf = requestAnimationFrame(loop);
    };

    pointerHandlerRef.current = (x, y, active) => {
      if (!animate) return;
      mouse.x = x;
      mouse.y = y;
      mouse.active = active;
      if (active && !running) {
        running = true;
        raf = requestAnimationFrame(loop);
      }
    };

    document.fonts.ready.then(() => {
      if (cancelled) return;
      const measure = () => {
        const w = wrap.getBoundingClientRect().width;
        if (Math.abs(w - lastWidth) < 1) return;
        lastWidth = w;
        setRatio(build(w));
      };
      measure();
      ro = new ResizeObserver(measure);
      ro.observe(wrap);
      if (animate) {
        io = new IntersectionObserver(
          (entries) => {
            if (entries[0]?.isIntersecting) {
              if (!running) {
                running = true;
                raf = requestAnimationFrame(loop);
              }
            } else {
              running = false;
              cancelAnimationFrame(raf);
            }
          },
          { threshold: 0.25 },
        );
        io.observe(wrap);
      }
    });

    return () => {
      cancelled = true;
      running = false;
      cancelAnimationFrame(raf);
      ro?.disconnect();
      io?.disconnect();
      pointerHandlerRef.current = null;
    };
  }, [text, color, hoverColor, gap, dotSize, radius, force, fade, assemble, twinkle]);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactiveRef.current) return;
    if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    pointerHandlerRef.current?.(e.clientX - rect.left, e.clientY - rect.top, true);
  };

  const onLeave = () => {
    pointerHandlerRef.current?.(-9999, -9999, false);
  };

  return (
    <div
      ref={wrapRef}
      role="img"
      aria-label={text}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      onPointerCancel={onLeave}
      style={{ aspectRatio: `${1 / ratio}` }}
      className="relative w-full touch-pan-y select-none"
    >
      <canvas ref={canvasRef} className="absolute inset-0 block h-full w-full" />
    </div>
  );
}
