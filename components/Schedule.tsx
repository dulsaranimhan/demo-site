import Reveal from "./Reveal";

// TODO: replace with the real run of show.
const SLOTS = [
  { time: "6:30 PM", title: "Doors open", text: "Settle in as the pahana are lit and the hall fills with flowers." },
  { time: "7:00 PM", title: "Opening — The Strings", text: "The violin and string ensemble open the evening." },
  { time: "7:45 PM", title: "Guest performances", text: "Special artists share songs of the island." },
  { time: "8:45 PM", title: "Interval", text: "A short break among the lotus-lit foyer." },
  { time: "9:15 PM", title: "Grand finale", text: "All voices and strings together for a closing to remember." },
];

export default function Schedule() {
  return (
    <ol className="sch">
      {SLOTS.map((s, i) => (
        <Reveal key={s.title} delay={i * 90} className="sch-item">
          <span className="sch-time">{s.time}</span>
          <span className="sch-dot" />
          <div>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </div>
        </Reveal>
      ))}
    </ol>
  );
}
