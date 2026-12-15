import { BarChart, LineChart } from "@/components/Widgets";
import { site, bookHref } from "@/site";
import ArrowIcon from "@/components/ArrowIcon";
import Reveal from "../shared/Reveal";
import ContactMotion from "./Contact.motion";
import "./Contact.css";

export default function Contact() {
  return (
    <section className="contact container" id="contact">
      <ContactMotion>
        <div className="contact__panel">
          <div className="contact__text">
            <Reveal>Tell us what you are building</Reveal>
            <p className="lead">A short call, no deck needed. You leave with a plan either way.</p>
            <div className="contact__actions">
              <a className="btn btn--primary" href={`mailto:${site.email}`}>Write to us<ArrowIcon /></a>
              <a className="btn" href={bookHref}>Book a call</a>
            </div>
          </div>
          <div className="contact__art" aria-hidden="true"><LineChart title="Visit statistics" badge="Sample" /><BarChart /></div>
        </div>
      </ContactMotion>
    </section>
  );
}
