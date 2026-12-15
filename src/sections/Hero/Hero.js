import Showreel from "@/components/Showreel";
import { BarChart, LineChart } from "@/components/Widgets";
import HeroMotion from "./Hero.motion";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <HeroMotion>
        <div className="container hero__inner">
          <p className="pill">Digital brand design studio</p>
          <h1 className="hero__title">Brands, motion and websites for SaaS founders</h1>
          <p className="hero__sub lead">We design it, animate it and build it.</p>
          <div className="hero__actions">
            <a className="btn btn--primary" href="#contact">Book a call</a>
            <a className="btn" href="#stages">See how we work</a>
          </div>
        </div>

        <div className="floats" aria-hidden="true">
          <div className="float float--line" data-speed="1.1" data-rot="-3"><LineChart title="Signups" badge="Sample" /></div>
          <div className="float float--bars" data-speed="0.8" data-rot="3"><BarChart /></div>
          <div className="float float--orb" data-speed="1.4" data-rot="0">Motion</div>
          <div className="float float--note" data-speed="1.6" data-rot="-3"><span className="note__who">Founder</span><p>Make the trial button louder?</p></div>
          <div className="float float--swatch" data-speed="0.6" data-rot="4"><span className="sw sw--accent" /><span className="sw sw--cool" /><span className="sw sw--ink" /></div>
        </div>

        <div className="container reel-wrap">
          <Showreel />
        </div>
      </HeroMotion>
    </section>
  );
}
