"use client";

import { useRef } from "react";
const ITEMS = [
  { label: "Strings", tone: "g1" },
  { label: "Stage", tone: "g2" },
  { label: "Crowd", tone: "g3" },
  { label: "Lights", tone: "g4" },
  { label: "Artists", tone: "g5" },
  { label: "Finale", tone: "g6" },
];

/** Horizontal drag gallery. Swap the illustrated tiles for real photos (see README). */
export default function Gallery() {
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef({ down: false, x: 0, left: 0, moved: false });

  const onDown = (e: React.PointerEvent) => {
    const el = track.current;
    if (!el) return;
    drag.current = { down: true, x: e.clientX, left: el.scrollLeft, moved: false };
  };
  const onMove = (e: React.PointerEvent) => {
    const el = track.current;
    const d = drag.current;
    if (!el || !d.down) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 4) d.moved = true;
    el.scrollLeft = d.left - dx;
  };
  const onUp = () => {
    drag.current.down = false;
  };
  const by = (dir: number) =>
    track.current?.scrollBy({ left: dir * Math.min(520, window.innerWidth * 0.8), behavior: "smooth" });

  return (
    <div className="gx">
      <div
        ref={track}
        className="gx-track"
        data-hot
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerLeave={onUp}
      >
        {ITEMS.map((g, i) => (
          <figure key={g.label} className={`gx-tile ${g.tone}`} style={{ ["--r" as string]: i % 2 ? "2deg" : "-2deg" }}>
            <span className="gx-ph">Photo</span>
            <figcaption>
              <span>{String(i + 1).padStart(2, "0")}</span>
              {g.label}
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="gx-ctl">
        <button className="gx-btn" onClick={() => by(-1)} aria-label="Previous">←</button>
        <button className="gx-btn" onClick={() => by(1)} aria-label="Next">→</button>
      </div>
    </div>
  );
}
