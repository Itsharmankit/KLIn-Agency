import ArrowIcon from "@/components/ArrowIcon";
import Logo from "@/components/Logo";
import { site, bookHref } from "@/site";
import FooterMotion from "./Footer.motion";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer container">
      <FooterMotion><p className="footer__mark"><Logo /></p></FooterMotion>
      <a className="footer__mail" href={`mailto:${site.email}`}>{site.email}<ArrowIcon /></a>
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
      <p className="footer__big" aria-hidden="true">studio</p>
    </footer>
  );
}
