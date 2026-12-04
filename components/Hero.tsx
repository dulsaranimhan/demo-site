"use client";

import { useEffect, useRef } from "react";
import { useScrollScene } from "@/lib/hooks";
import Petals from "./Petals";
import { Lotus, Moonstone, Violin, SkylineFar, SkylineMid, SkylineNear } from "./Art";

/** Pinned cinematic hero: scroll drives parallax, the title fades and a second headline takes over. */
export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  useScrollScene(ref, undefined, "--hp");

  // Gentle mouse parallax
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onMove = (e: PointerEvent) => {
      el.style.setProperty("--mx", ((e.clientX / window.innerWidth - 0.5) * 2).toFixed(3));
      el.style.setProperty("--my", ((e.clientY / window.innerHeight - 0.5) * 2).toFixed(3));
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <section ref={ref} id="top" className="hx">
      <div className="hx-stage">
        <div className="hx-sky" />
        <div className="hx-sun" />
        <Petals />

        <div className="hx-moon">
          <Moonstone className="moonstone" />
        </div>

        <SkylineFar className="hx-layer hx-far" />
        <SkylineMid className="hx-layer hx-mid" />

        <Violin className="hx-violin" />

        <div className="hx-title-wrap">
          <p className="eyebrow hx-eyebrow">A Night of Sri Lankan Music</p>
          <h1 className="hx-title" aria-label="Thambarawila">
            {"THAMBARAWILA".split("").map((c, i) => (
              <span key={i} style={{ animationDelay: `${2.5 + i * 0.07}s` }}>
                {c}
              </span>
            ))}
          </h1>
          <p className="hx-sinhala">තඹරාවිල</p>
          <Lotus className="hx-lotus" />
        </div>

        <div className="hx-headline" aria-hidden="true">
          <span>A Journey</span>
          <span>Through Song</span>
          <span>&amp; Petals</span>
        </div>

        <SkylineNear className="hx-layer hx-near" />

        <div className="hx-cue">
          <span>Scroll to explore</span>
          <i />
        </div>
      </div>
    </section>
  );
}
