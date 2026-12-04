"use client";

import { useEffect, useState } from "react";

// TODO: set the real show date/time (Sri Lanka time, UTC+5:30)
const SHOW_DATE = new Date("2027-03-20T18:30:00+05:30").getTime();

function parts(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
  };
}

export default function Countdown() {
  const [left, setLeft] = useState<ReturnType<typeof parts> | null>(null);

  useEffect(() => {
    const tick = () => setLeft(parts(SHOW_DATE - Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const items: [string, number | undefined][] = [
    ["Days", left?.days],
    ["Hours", left?.hours],
    ["Minutes", left?.minutes],
    ["Seconds", left?.seconds],
  ];

  return (
    <div className="countdown" role="timer" aria-label="Time until the show">
      {items.map(([label, value]) => (
        <div key={label} className="count-cell">
          <span className="count-num">{String(value ?? 0).padStart(2, "0")}</span>
          <span className="count-label">{label}</span>
        </div>
      ))}
    </div>
  );
}
