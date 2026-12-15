import MarqueeMotion from "./Marquee.motion";
import "./Marquee.css";

const rows = [
  ["Logos", "Type systems", "Pitch decks", "Social posts", "Packaging", "Icons"],
  ["Logo animation", "Launch films", "Landing pages", "Webflow sites", "Next.js sites", "Brand books"],
];

export default function Marquee() {
  return (
    <section className="marquee" aria-label="Things we design">
      <MarqueeMotion>
        {rows.map((row, i) => (
          <ul key={i} className="marquee__row">
            {[...row, ...row].map((w, n) => <li key={n} aria-hidden={n >= row.length || undefined}>{w}</li>)}
          </ul>
        ))}
      </MarqueeMotion>
    </section>
  );
}
