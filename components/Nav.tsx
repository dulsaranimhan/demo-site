"use client";

import { useEffect, useState } from "react";

export default function Nav() {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav ${solid ? "nav-solid" : ""}`}>
      <a href="#top" className="nav-logo">THAMBARAWILA</a>
      <nav className="nav-links">
        <a href="#about">About</a>
        <a href="#story">Story</a>
        <a href="#lineup">Lineup</a>
        <a href="#gallery">Gallery</a>
      </nav>
      <a href="#tickets" className="btn btn-ghost">Buy Tickets</a>
    </header>
  );
}
