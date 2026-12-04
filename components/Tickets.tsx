"use client";

import { Blossom, Lotus, Moonstone } from "./Art";

// TODO: replace names, prices and the booking link with the real ones.
const TIERS = [
  {
    name: "General",
    price: "LKR 2,500",
    perks: ["Reserved seat", "Full concert access", "Digital ticket"],
    art: <Blossom className="tier-art" hue="#f6c453" />,
  },
  {
    name: "Premium",
    price: "LKR 5,000",
    perks: ["Front-section seat", "Full concert access", "Souvenir lotus pin"],
    art: <Lotus className="tier-art" />,
    featured: true,
  },
  {
    name: "VIP",
    price: "LKR 10,000",
    perks: ["Front-row seat", "Meet the artists", "Souvenir lotus pin"],
    art: <Moonstone className="tier-art" />,
  },
];

export default function Tickets() {
  const tilt = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--rx", `${(-y * 10).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${(x * 12).toFixed(2)}deg`);
  };
  const reset = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  };

  return (
    <div className="tiers">
      {TIERS.map((t) => (
        <div
          key={t.name}
          className={`tier ${t.featured ? "featured" : ""}`}
          onPointerMove={tilt}
          onPointerLeave={reset}
        >
          {t.featured && <span className="tier-badge">Most loved</span>}
          <div className="tier-art-wrap">{t.art}</div>
          <h3>{t.name}</h3>
          <p className="tier-price">{t.price}</p>
          <ul>
            {t.perks.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <a href="#" className={`btn ${t.featured ? "btn-solid" : "btn-ghost"}`}>
            Book {t.name}
          </a>
        </div>
      ))}
    </div>
  );
}
