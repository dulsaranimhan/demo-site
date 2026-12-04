"use client";

import { useEffect, type RefObject } from "react";

/**
 * Tracks how far a tall "scene" section has been scrolled (0 → 1) and writes it
 * to the CSS variable --sp on the element. Optionally reports progress to a callback.
 */
export function useScrollScene(
  ref: RefObject<HTMLElement | null>,
  onProgress?: (p: number) => void,
  prop = "--sp"
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;

    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
      el.style.setProperty(prop, p.toFixed(4));
      onProgress?.(p);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref, prop]);
}
