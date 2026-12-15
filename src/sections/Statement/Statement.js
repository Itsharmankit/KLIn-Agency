import StatementMotion from "./Statement.motion";
import "./Statement.css";

export default function Statement() {
  return (
    <section className="statement container" aria-label="What we do">
      <StatementMotion>
        <p className="statement__text">Early teams rarely need more slides. They need a brand people remember, motion that explains the product, and a website that turns visits into calls.</p>
      </StatementMotion>
    </section>
  );
}
