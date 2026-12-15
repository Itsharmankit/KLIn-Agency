import Reveal from "../shared/Reveal";
import FAQMotion from "./FAQ.motion";
import "./FAQ.css";

const faq = [
  ["How do we start?", "A call to understand the product, then a written proposal with scope, team and timeline."],
  ["Do you build, or only design?", "Both. We design the site, then build it in Next.js or Webflow and hand it over ready to edit."],
  ["Can you work with our in-house team?", "Yes. We join your tools and rituals, and every file stays in your workspace."],
];

export default function FAQ() {
  return (
    <section className="faq container" id="faq">
      <FAQMotion>
        <Reveal>Questions founders ask</Reveal>
        <div className="faq__list">
          {faq.map(([qn, a]) => (
            <details key={qn} className="faq__item">
              <summary>{qn}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </FAQMotion>
    </section>
  );
}
