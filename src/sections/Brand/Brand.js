import Logo from "@/components/Logo";
import { site } from "@/site";
import Reveal from "../shared/Reveal";
import BrandMotion from "./Brand.motion";
import "./Brand.css";

export default function Brand() {
  return (
    <section className="brand container" id="brand">
      <BrandMotion>
        <div className="brand__head">
          <Reveal>Our own brand, made the way we make yours</Reveal>
          <p className="lead">No client screenshots yet, so here is the KLIN identity at work.</p>
        </div>
        <div className="brand__grid">
          <figure className="tile tile--logo"><Logo /><figcaption>Wordmark</figcaption></figure>
          <figure className="tile tile--poster"><p className="poster__line">Make it</p><p className="poster__line poster__line--accent">move.</p><figcaption>Poster</figcaption></figure>
          <figure className="tile tile--card"><div className="card"><Logo /><p>Branding, motion, web and automation</p><p className="measured">{site.email}</p></div><figcaption>Business card</figcaption></figure>
          <figure className="tile tile--motion"><Logo className="logo--spread" /><figcaption>Logo in motion: scroll to spread the letters</figcaption></figure>
        </div>
      </BrandMotion>
    </section>
  );
}
