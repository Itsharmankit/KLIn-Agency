import Logo from "@/components/Logo";
import { site } from "@/site";
import NavMotion from "./Nav.motion";
import "./Nav.css";

const links = [["#work", "Work"], ["#services", "Services"], ["#brand", "Our brand"], ["#stages", "Stages"], ["#faq", "Questions"]];

export default function Nav() {
  return (
    <header className="nav">
      <NavMotion>
        <div className="nav__bar">
          <a className="nav__mark" href="#top"><Logo title={`${site.name} home`} /></a>
          <nav aria-label="Main">
            <ul className="nav__links">
              {links.map(([h, t]) => <li key={h}><a href={h}>{t}</a></li>)}
            </ul>
          </nav>
          <details className="nav__menu">
            <summary>Menu</summary>
            <ul>{links.map(([h, t]) => <li key={h}><a href={h}>{t}</a></li>)}</ul>
          </details>
          <a className="btn btn--primary btn--sm" href="#contact">Book a call</a>
        </div>
      </NavMotion>
    </header>
  );
}
