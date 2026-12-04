"use client";

import { useEffect, useRef, useState } from "react";
import { Lotus } from "./Art";

/** Global UI chrome: preloader, scroll progress bar, custom cursor, magnetic buttons. */
export default function Chrome() {
  const bar = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 2400);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("is-loading", !loaded);
  }, [loaded]);

  useEffect(() => {
    const root = document.documentElement;
    let raf = 0;
    let tx = -100, ty = -100, rx = -100, ry = -100;
    let magnet: HTMLElement | null = null;

    const onScroll = () => {
      const h = root.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${h > 0 ? window.scrollY / h : 0})`;
    };

    const resetMagnet = () => {
      if (magnet) {
        magnet.style.setProperty("--tx", "0px");
        magnet.style.setProperty("--ty", "0px");
        magnet = null;
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      root.classList.add("has-cursor");
      tx = e.clientX;
      ty = e.clientY;
      const target = e.target as HTMLElement | null;
      ring.current?.classList.toggle("hot", !!target?.closest("a, button, [data-hot]"));

      const btn = target?.closest<HTMLElement>(".btn");
      if (btn !== magnet) resetMagnet();
      if (btn) {
        magnet = btn;
        const r = btn.getBoundingClientRect();
        btn.style.setProperty("--tx", `${(e.clientX - (r.left + r.width / 2)) * 0.28}px`);
        btn.style.setProperty("--ty", `${(e.clientY - (r.top + r.height / 2)) * 0.4}px`);
      }
    };

    const loop = () => {
      rx += (tx - rx) * 0.18;
      ry += (ty - ry) * 0.18;
      if (dot.current) dot.current.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = requestAnimationFrame(loop);
    };

    onScroll();
    raf = requestAnimationFrame(loop);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onMove);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <>
      <div className={`preloader ${loaded ? "done" : ""}`} aria-hidden={loaded}>
        <Lotus className="pre-lotus" />
        <p className="pre-title">THAMBARAWILA</p>
        <p className="pre-sub">තඹරාවිල</p>
        <div className="pre-line" />
      </div>
      <div className="progress" ref={bar} />
      <div className="cursor-ring" ref={ring} />
      <div className="cursor-dot" ref={dot} />
    </>
  );
}
