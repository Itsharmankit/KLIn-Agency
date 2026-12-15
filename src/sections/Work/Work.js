import Reveal from "../shared/Reveal";
import WorkMotion from "./Work.motion";
import "./Work.css";

// Concept work: self-initiated briefs for made-up startups. Replace with client projects when you have them.
const projects = [
  {
    id: "pellin",
    name: "Pellin",
    brief: "Invoicing for freelancers who hate chasing payments. A calm brand and an app that makes getting paid feel routine.",
    tags: ["Brand identity", "Product design"],
    visual: (
      <div className="pv pv--pellin">
        <div className="pv-pellin__brand">
          <span className="pv-pellin__mark" />
          <span className="pv-pellin__word">pellin</span>
        </div>
        <div className="pv-pellin__invoice">
          <div className="pv-row"><span>Invoice 0042</span><span className="pv-pellin__paid">Paid</span></div>
          <p className="pv-pellin__client">Studio Ferro</p>
          <p className="pv-pellin__amount">€2,400.00</p>
          <div className="pv-row pv-pellin__meta"><span>Sent 3 Mar</span><span>Paid 5 Mar</span></div>
          <span className="pv-pellin__btn">Send reminder</span>
        </div>
      </div>
    ),
  },
  {
    id: "norrow",
    name: "Norrow",
    brief: "Route planning for delivery fleets. A launch film and site that explain the product with one moving map.",
    tags: ["Motion design", "Web design"],
    visual: (
      <div className="pv pv--norrow">
        <svg className="pv-norrow__map" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid meet">
          <g className="pv-norrow__grid">
            <path d="M-600 60H1000M-600 130H1000M-600 200H1000M-120 -600V900M80 -600V900M180 -600V900M290 -600V900M500 -600V900" />
          </g>
          <path className="pv-norrow__route" d="M30 195 C 80 195, 95 140, 150 140 S 220 60, 270 80 S 330 170, 360 150" />
          <circle className="pv-norrow__stop" cx="30" cy="195" r="7" />
          <circle className="pv-norrow__stop" cx="150" cy="140" r="7" />
          <circle className="pv-norrow__stop" cx="270" cy="80" r="7" />
          <circle className="pv-norrow__stop pv-norrow__stop--end" cx="360" cy="150" r="9" />
        </svg>
        <div className="pv-norrow__eta"><span className="pv-norrow__word">norrow</span><span>4 stops, ETA 14:20</span></div>
      </div>
    ),
  },
  {
    id: "keelby",
    name: "Keelby",
    brief: "Product analytics small SaaS teams can read in a minute. A landing page designed and built in Next.js.",
    tags: ["Web design", "Web development"],
    visual: (
      <div className="pv pv--keelby">
        <div className="pv-keelby__nav"><span className="pv-keelby__word">keelby</span><span className="pv-keelby__cta">Start free</span></div>
        <p className="pv-keelby__h">Know what your users do next.</p>
        <div className="pv-keelby__chart">
          {[38, 52, 46, 64, 58, 80, 92].map((h, i) => <span key={i} style={{ "--h": `${h}%` }} />)}
        </div>
      </div>
    ),
  },
];

export default function Work() {
  return (
    <section className="work container" id="work">
      <WorkMotion>
        <div className="section-head">
          <p className="pill">Concept work</p>
          <Reveal>Briefs we set ourselves</Reveal>
          <p className="lead work__lead">Startups we made up, so you can see how we think before we work together.</p>
        </div>
        <ol className="work__list">
          {projects.map((p) => (
            <li key={p.id} className="work__card">
              <div className="work__text">
                <ul className="work__tags">
                  <li className="work__tag work__tag--concept">Concept</li>
                  {p.tags.map((t) => <li key={t} className="work__tag">{t}</li>)}
                </ul>
                <h3>{p.name}</h3>
                <p>{p.brief}</p>
              </div>
              <div className="work__visual" aria-hidden="true">{p.visual}</div>
            </li>
          ))}
        </ol>
      </WorkMotion>
    </section>
  );
}
