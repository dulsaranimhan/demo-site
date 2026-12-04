const WORDS = ["THAMBARAWILA", "තඹරාවිල", "VIOLIN", "NELUM MAL", "PAHANA", "SRI LANKAN MUSIC", "SANDAKADA PAHANA"];

export default function Marquee() {
  const row = (
    <div className="mq-row">
      {WORDS.map((w) => (
        <span key={w}>
          {w}
          <i>✦</i>
        </span>
      ))}
    </div>
  );
  return (
    <div className="mq" aria-hidden="true">
      <div className="mq-track">
        {row}
        {row}
      </div>
    </div>
  );
}
