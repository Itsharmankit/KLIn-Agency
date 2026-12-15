import Logo from "@/components/Logo";
import { site, bookHref } from "@/site";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer container">
      <p className="footer__mark"><Logo /></p>
      <a className="footer__mail" href={`mailto:${site.email}`}>{site.email}</a>
      <div className="footer__cols">
        <ul aria-label="Studio">
          <li><a href="#work">Work</a></li>
          <li><a href="#stages">Stages</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#brand">Our brand</a></li>
          <li><a href="#faq">Questions</a></li>
        </ul>
        <ul aria-label="Contact">
          <li><a href={bookHref}>Book a call</a></li>
        </ul>
      </div>
    </footer>
  );
}
