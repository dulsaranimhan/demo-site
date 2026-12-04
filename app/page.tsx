import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Story from "@/components/Story";
import Marquee from "@/components/Marquee";
import Schedule from "@/components/Schedule";
import Gallery from "@/components/Gallery";
import Tickets from "@/components/Tickets";
import Countdown from "@/components/Countdown";
import Faq from "@/components/Faq";
import Reveal from "@/components/Reveal";
import { Lotus, Lamp, Wave } from "@/components/Art";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <Marquee />

      {/* ABOUT */}
      <section id="about" className="section about">
        <Reveal>
          <p className="eyebrow">The Show</p>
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
            Thambarawila is a celebration of Sri Lankan music: the sweep of the violin, the warmth of familiar
            melodies, and the quiet beauty of nelum mal and island flowers. An evening of song, colour and
            culture, made for every generation.
          </p>
          <div className="center">
            <a href="#tickets" className="btn btn-solid">Buy Tickets</a>
          </div>
        </Reveal>
      </section>

      <Story />

      {/* RUN OF SHOW */}
      <section id="lineup" className="section">
        <Reveal>
          <p className="eyebrow">The evening</p>
          <h2 className="h2">Run of Show</h2>
        </Reveal>
        <Schedule />
      </section>

      <div className="divider"><Wave className="divider-wave" /></div>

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
                <Lotus className="guest-lotus" />
              </div>
              <h3>{n}</h3>
              <span>Guest Performance</span>
            </Reveal>
          ))}
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="section wide">
        <Reveal>
          <p className="eyebrow">Moments</p>
          <h2 className="h2">Gallery</h2>
          <p className="lead small">Drag to explore. Replace these tiles with real photos from the show.</p>
        </Reveal>
        <Gallery />
      </section>

      {/* TICKETS */}
      <section id="tickets" className="section tickets">
        <Lamp className="lamp lamp-l" />
        <Lamp className="lamp lamp-r" />
        <Reveal>
          <p className="eyebrow">Reserve your seat</p>
          <h2 className="h2">Join the Night</h2>
          <Countdown />
        </Reveal>
        <Reveal delay={150}>
          <Tickets />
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
        <p>තඹරාවිල · A night of Sri Lankan music</p>
        <p className="footer-small">Need help? +94 XX XXX XXXX · hello@thambarawila.lk</p>
        <p className="footer-small">© 2026 Thambarawila. All rights reserved.</p>
      </footer>
    </main>
  );
}
