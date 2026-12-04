"use client";

import { useRef, useState } from "react";
import { useScrollScene } from "@/lib/hooks";
import { Violin, Lotus, Lamp } from "./Art";

const CHAPTERS = [
  {
    kicker: "Chapter I",
    title: "The Violin Speaks",
    text: "It begins with a single drawn bow. Strings carry the island's oldest melodies into the hall — tender, soaring, unmistakably ours.",
    art: <Violin className="st-violin" />,
  },
  {
    kicker: "Chapter II",
    title: "Nelum Mal Rises",
    text: "Like the lotus rising from still water, songs unfold petal by petal — voices, rhythm and colour opening together across the stage.",
    art: <Lotus className="st-lotus" />,
  },
  {
    kicker: "Chapter III",
    title: "Pahana Lights the Night",
    text: "Brass lamps are lit, and the evening glows. A finale of music, flowers and flame to send every heart home humming.",
    art: <Lamp className="st-lamp" />,
  },
];

/** Pinned scroll-story: three chapters swap as you scroll. */
export default function Story() {
  const ref = useRef<HTMLElement>(null);
  const [ch, setCh] = useState(0);

  useScrollScene(ref, (p) => setCh(Math.min(CHAPTERS.length - 1, Math.floor(p * CHAPTERS.length))));

  return (
    <section ref={ref} id="story" className="st" data-ch={ch}>
      <div className="st-stage">
        <div className="st-text">
          <p className="eyebrow left">{CHAPTERS[ch].kicker}</p>
          {CHAPTERS.map((c, i) => (
            <div key={c.title} className={`st-chapter ${i === ch ? "on" : ""}`}>
              <h2>{c.title}</h2>
              <p>{c.text}</p>
            </div>
          ))}
          <div className="st-dots">
            {CHAPTERS.map((c, i) => (
              <span key={c.title} className={i === ch ? "on" : ""} />
            ))}
          </div>
        </div>

        <div className="st-art">
          <div className="st-halo" />
          {CHAPTERS.map((c, i) => (
            <div key={c.title} className={`st-piece ${i === ch ? "on" : ""}`}>
              {c.art}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
