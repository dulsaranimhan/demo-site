import Nav from "@/components/Nav";
import Petals from "@/components/Petals";
import Countdown from "@/components/Countdown";
import Faq from "@/components/Faq";
import Reveal from "@/components/Reveal";
import { Violin, Lotus, Blossom, Moonstone, Lamp, Wave } from "@/components/Art";

const HIGHLIGHTS = [
  {
    title: "Violin & Strings",
    text: "Soaring violin passages and a rich string ensemble carry classic Sri Lankan melodies into new territory.",
    icon: <Violin className="hl-violin" />,
  },
  {
    title: "Nelum Mal Stage",
    text: "A stage dressed in lotus and living colour, where every song opens like a petal.",
    icon: <Lotus className="hl-icon" />,
  },
  {
    title: "Pahana Lit Evening",
    text: "Brass oil lamps, flowers and folk-inspired visuals set the mood for a night rooted in tradition.",
    icon: <Lamp className="hl-lamp" />,
  },
  {
    title: "Voices of the Island",
    text: "Guest vocalists and musicians share songs that speak of home, love and the rhythm of Lanka.",
    icon: <Blossom className="hl-icon" hue="#d6457f" />,
  },
];

const GALLERY = [
  { label: "Violin at dusk", tone: "g1", icon: <Violin className="g-art g-violin" /> },
  { label: "Nelum mal", tone: "g2", icon: <Lotus className="g-art" /> },
  { label: "Sandakada pahana", tone: "g3", icon: <Moonstone className="g-art" /> },
  { label: "Pahana", tone: "g4", icon: <Lamp className="g-art g-lamp" /> },
  { label: "Blossoms", tone: "g5", icon: <Blossom className="g-art" hue="#f6c453" /> },
  { label: "Evening melody", tone: "g6", icon: <Blossom className="g-art" hue="#ffffff" /> },
];

export default function Home() {
  return (
    <main id="top">
      <Nav />

      {/* HERO */}
      <section className="hero">
        <Petals />
        <div className="hero-moon">
          <Moonstone className="moonstone" />
        </div>

        <div className="hero-inner">
          <p className="eyebrow">A Night of Sri Lankan Music</p>
          <h1 className="title">
            {"THAMBARAWILA".split("").map((c, i) => (
              <span key={i} style={{ animationDelay: `${0.4 + i * 0.07}s` }}>
                {c}
              </span>
            ))}
          </h1>
          <Lotus className="hero-lotus" />
          <p className="tagline">Where violin strings meet lotus blooms</p>
          <a href="#tickets" className="btn btn-solid">Buy Tickets</a>
        </div>

        <Violin className="hero-violin" />
        <Wave className="hero-wave" />
      </section>

      {/* ABOUT */}
      <section id="about" className="section about">
        <Reveal>
          <p className="eyebrow">About the show</p>
          <h2 className="h2">The Day</h2>
        </Reveal>

        <Reveal delay={100} className="info-row">
          <div>
            <span className="info-k">Date</span>
            <span className="info-v">20th March</span>
          </div>
          <div>
            <span className="info-k">Time</span>
            <span className="info-v">6:30 P.M. Onwards</span>
          </div>
          <div>
            <span className="info-k">Venue</span>
            <span className="info-v">To Be Announced</span>
          </div>
        </Reveal>

        <Reveal delay={200}>
          <p className="lead">
            Thambarawila is a celebration of Sri Lankan music: the sweep of the violin, the warmth of
            familiar melodies, and the quiet beauty of nelum mal and island flowers. An unforgettable evening
            of song, colour and culture, made for every generation.
          </p>
        </Reveal>
      </section>

      <div className="divider"><Wave className="divider-wave" /></div>

      {/* HIGHLIGHTS */}
      <section id="the-day" className="section">
        <Reveal>
          <p className="eyebrow">What to expect</p>
          <h2 className="h2">An Evening of Tradition</h2>
        </Reveal>
        <div className="cards">
          {HIGHLIGHTS.map((h, i) => (
            <Reveal key={h.title} delay={i * 120} className="card">
              <div className="card-art">{h.icon}</div>
              <h3>{h.title}</h3>
              <p>{h.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* GUESTS */}
      <section className="section guests">
        <Reveal>
          <p className="eyebrow">Guest performances</p>
          <h2 className="h2">Featured Artists</h2>
        </Reveal>
        <div className="guest-row">
          {["Artist Name", "Artist Name", "Artist Name"].map((n, i) => (
            <Reveal key={i} delay={i * 120} className="guest">
              <div className="guest-ring">
                <Moonstone className="guest-moon" />
              </div>
              <h3>{n}</h3>
              <span>Guest Performance</span>
            </Reveal>
          ))}
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="section">
        <Reveal>
          <p className="eyebrow">Moments</p>
          <h2 className="h2">Gallery</h2>
          <p className="lead small">
            A glimpse into melodies, colour and culture. Replace these tiles with real photos from the show.
          </p>
        </Reveal>
        <div className="gallery">
          {GALLERY.map((g, i) => (
            <Reveal key={g.label} delay={i * 80} className={`tile ${g.tone} t${i + 1}`}>
              {g.icon}
              <span className="tile-label">{g.label}</span>
            </Reveal>
          ))}
        </div>
      </section>

      {/* TICKETS */}
      <section id="tickets" className="section tickets">
        <Lamp className="lamp lamp-l" />
        <Lamp className="lamp lamp-r" />
        <Reveal>
          <p className="eyebrow">Doors open soon</p>
          <h2 className="h2">Join the Night</h2>
          <Countdown />
          <p className="lead small">
            Step into an evening where strings, song and lotus-light come together. Reserve your seat for
            Thambarawila today.
          </p>
          <a href="#" className="btn btn-solid">Buy Tickets</a>
        </Reveal>
      </section>

      {/* FAQ */}
      <section className="section faq-section">
        <Reveal>
          <p className="eyebrow">Good to know</p>
          <h2 className="h2">Questions</h2>
          <Faq />
        </Reveal>
      </section>

      <footer className="footer">
        <Lotus className="footer-lotus" />
        <h3>THAMBARAWILA</h3>
        <p>A night of Sri Lankan music</p>
        <p className="footer-small">Need help? +94 XX XXX XXXX · hello@thambarawila.lk</p>
        <p className="footer-small">© 2026 Thambarawila. All rights reserved.</p>
      </footer>
    </main>
  );
}
