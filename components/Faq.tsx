"use client";

import { useState } from "react";

const FAQS = [
  {
    q: "What time should I arrive?",
    a: "We recommend arriving 30–45 minutes before the show so you can settle in and find your seat without rushing.",
  },
  {
    q: "Will transportation be provided?",
    a: "Transport details will be announced closer to the date. Follow our social pages for updates.",
  },
  {
    q: "Where can I park at the venue?",
    a: "Parking information for the venue will be shared with ticket holders before the show.",
  },
  {
    q: "Can I purchase tickets at the entrance?",
    a: "Availability at the door depends on sell-out. We recommend booking early to secure your seat.",
  },
  {
    q: "Are photography and video recording permitted?",
    a: "Please keep phones silent and avoid flash photography so everyone can enjoy the music.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="faq">
      {FAQS.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q} className={`faq-item ${isOpen ? "open" : ""}`}>
            <button
              className="faq-q"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : i)}
            >
              <span>{f.q}</span>
              <span className="faq-sign">{isOpen ? "−" : "+"}</span>
            </button>
            {isOpen && <p className="faq-a">{f.a}</p>}
          </div>
        );
      })}
    </div>
  );
}
