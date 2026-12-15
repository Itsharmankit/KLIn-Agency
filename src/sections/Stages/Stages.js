import { BarChart, SignUp } from "@/components/Widgets";
import Reveal from "../shared/Reveal";
import StagesMotion from "./Stages.motion";
import "./Stages.css";

const stages = [
  {
    tab: "Pre-seed",
    title: "Prove the idea",
    body: "A clickable prototype and a first identity, so you test with users and pitch with something real.",
    shot: (
      <div className="shot shot--wire" aria-hidden="true">
        <SignUp />
        <div className="note"><span className="note__who">Founder</span><p>Can sign-up be one step?</p></div>
      </div>
    ),
  },
  {
    tab: "Seed",
    title: "Launch with a brand",
    body: "Name, logo, type and colour, then the site and onboarding that turn visitors into users.",
    shot: (
      <div className="shot shot--brand" aria-hidden="true">
        <div className="mark"><span className="mark__a" /><span className="mark__b" /></div>
        <div className="swatches">
          <span className="sw sw--accent" /><span className="sw sw--ink" /><span className="sw sw--cool" /><span className="sw sw--paper" />
        </div>
        <p className="specimen">Aa</p>
        <p className="measured">Outfit 500 / 400</p>
        <div className="kit">
          <div className="kit__icons"><span /><span /><span /></div>
          <p className="kit__scale"><span>Display 72</span><span>Heading 32</span><span>Body 16</span></p>
        </div>
      </div>
    ),
  },
  {
    tab: "Series A",
    title: "Scale without the mess",
    body: "A design system your engineers ship from, and product work that keeps pace with the roadmap.",
    shot: (
      <div className="shot shot--system" aria-hidden="true">
        <div className="sys-row"><span className="mini mini--primary">Primary</span><span className="mini">Default</span><span className="mini mini--off">Disabled</span></div>
        <div className="sys-input">name@company.com</div>
        <div className="sys-row"><span className="chip chip--cool">v4</span><span className="chip">Button</span><span className="chip">Input</span><span className="chip">Toggle</span></div>
        <div className="toggle"><span /></div>
        <BarChart title="Weekly releases" />
      </div>
    ),
  },
];

export default function Stages() {
  return (
    <section className="stages" id="stages">
      <StagesMotion>
        <div className="stages__pin container">
          <div className="stages__head">
            <Reveal>Built for the stage you are in</Reveal>
            <ol className="stages__tabs" aria-label="Stages">
              {stages.map((s) => <li key={s.tab} className="stages__tab">{s.tab}</li>)}
            </ol>
            <div className="stages__track"><span className="stages__bar" /></div>
          </div>
          <div className="stages__list">
            {stages.map((s) => (
              <article key={s.tab} className="stage">
                <div className="stage__text">
                  <p className="stage__tag">{s.tab}</p>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </div>
                {s.shot}
              </article>
            ))}
          </div>
        </div>
      </StagesMotion>
    </section>
  );
}
