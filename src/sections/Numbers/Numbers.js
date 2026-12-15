import NumbersMotion from "./Numbers.motion";
import "./Numbers.css";

// Facts taken from the copy on this page. Swap in real results once you have them.
const numbers = [
  ["5", "Disciplines in one team, from brand to code"],
  ["3", "Startup stages we plan for: pre-seed, seed and Series A"],
  ["100%", "Of files stay in your workspace"],
  ["2", "Stacks we build in: Next.js and Webflow"],
];

export default function Numbers() {
  return (
    <section className="numbers container" aria-label="How we work">
      <NumbersMotion>
        <ul className="numbers__grid">
          {numbers.map(([n, t]) => <li key={t} className="number"><p className="number__n">{n}</p><p>{t}</p></li>)}
        </ul>
      </NumbersMotion>
    </section>
  );
}
