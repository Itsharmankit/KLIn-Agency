import { Browser, Code, LineChart, Marks, Strategy } from "@/components/Widgets";
import LiveCalendar from "@/components/LiveCalendar";
import Reveal from "../shared/Reveal";
import ServicesMotion from "./Services.motion";
import "./Services.css";

const services = [
  { title: "Brand identity", body: "Name, logo, type and colour that hold up from the pitch deck to the app icon.", visual: <Strategy /> },
  { title: "Graphic design", body: "Social posts, decks, ads and print, all from one system so nothing looks off-brand.", visual: <Marks /> },
  { title: "Motion design", body: "Logo animation, product walkthroughs and launch films that explain instead of decorate.", visual: <div className="stack"><LineChart title="Launch film" badge="00:12" /><LiveCalendar /></div> },
  { title: "Web design", body: "Pages planned around what visitors need to do, with scroll and motion that guide them.", visual: <Browser /> },
  { title: "Web development", body: "Fast sites in Next.js or Webflow that your team can edit without us.", visual: <Code /> },
];

export default function Services() {
  return (
    <section className="services" id="services">
      <ServicesMotion>
        <div className="container">
          <div className="section-head">
            <p className="pill">Complete solution</p>
            <Reveal>What we make</Reveal>
          </div>
          <ul className="bento">
            {services.map((s) => (
              <li key={s.title} className="service">
                <h3>{s.title}</h3>
                <p>{s.body}</p>
                <div className="service__art" aria-hidden="true">{s.visual}</div>
              </li>
            ))}
          </ul>
        </div>
      </ServicesMotion>
    </section>
  );
}
