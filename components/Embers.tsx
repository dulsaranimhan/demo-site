"use client";

import { useEffect, useRef } from "react";

/** Slow-rising golden embers / fireflies drawn on a canvas for a cinematic atmosphere. */
export default function Embers() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0, h = 0, raf = 0;

    const resize = () => {
      w = c.clientWidth;
      h = c.clientHeight;
      c.width = w * dpr;
      c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawn = (init: boolean) => ({
      x: Math.random() * w,
      y: init ? Math.random() * h : h + 12,
      r: Math.random() * 2.2 + 0.6,
      vy: -(Math.random() * 0.45 + 0.12),
      vx: (Math.random() - 0.5) * 0.25,
      ph: Math.random() * Math.PI * 2,
      hue: Math.random() < 0.7 ? 42 : 335,
    });

    resize();
    const ps = Array.from({ length: 70 }, () => spawn(true));

    const frame = (t: number) => {
      raf = requestAnimationFrame(frame);
      if (window.scrollY > window.innerHeight * 2.5) return; // hero is off-screen
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < ps.length; i++) {
        const p = ps[i];
        p.x += p.vx + Math.sin(t / 1800 + p.ph) * 0.18;
        p.y += p.vy;
        if (p.y < -12) ps[i] = spawn(false);
        const a = 0.35 + 0.35 * Math.sin(t / 700 + p.ph);
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 6);
        g.addColorStop(0, `hsla(${p.hue}, 90%, 72%, ${a})`);
        g.addColorStop(1, `hsla(${p.hue}, 90%, 60%, 0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 6, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    raf = requestAnimationFrame(frame);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} className="hx-embers" aria-hidden="true" />;
}
