"use client";
import { useRef, useState } from "react";
import { gsap, ScrollTrigger, MQ, useGSAP } from "@/lib/motion";
import Logo, { LETTERS } from "@/components/Logo";
import { site } from "@/site";
import "./Widgets.css";
import "./Showreel.css";

// Hero showreel: plays your video if site.showreel is set, otherwise a live KLIN motion piece.
// Either way it pauses off screen, under reduced motion, and with the button.
export default function Showreel() {
  const ref = useRef(null);
  const media = useRef(null);
  const [playing, setPlaying] = useState(true);
  const held = useRef(false);

  useGSAP(
    () => {
      const q = gsap.utils.selector(ref);
      const reduce = matchMedia(MQ.reduce).matches;
      let tl;

      if (!site.showreel) {
        tl = gsap.timeline({ repeat: -1, repeatDelay: 0.4, paused: true });
        const letters = q(LETTERS.map((l) => `.reel__logo .logo__${l}`).join(", "));
        tl.from(letters, { yPercent: 120, autoAlpha: 0, duration: 0.7, stagger: 0.08, ease: "power4.out" })
          .from(q(".reel__logo .logo__dot"), { scale: 0, transformOrigin: "50% 50%", duration: 0.4, ease: "back.out(3)" }, "-=0.2")
          .to(q(".reel__logo"), { autoAlpha: 0, y: -30, duration: 0.5, ease: "power2.in" }, "+=0.8");
        q(".reel__word").forEach((w) => {
          tl.fromTo(w, { yPercent: 110, opacity: 1 }, { yPercent: 0, duration: 0.6, ease: "power4.out" })
            .to(w, { yPercent: -110, duration: 0.5, ease: "power3.in" }, "+=0.6");
        });
        tl.fromTo(q(".reel__tile"), { y: 80, rotation: (i) => ((i % 3) - 1) * 8, autoAlpha: 0, scale: 1 }, { y: 0, rotation: 0, autoAlpha: 1, duration: 0.8, stagger: 0.1, ease: "power4.out" })
          .to(q(".reel__tile"), { autoAlpha: 0, scale: 0.9, duration: 0.5, stagger: 0.05, ease: "power2.in" }, "+=1.2")
          .set(q(".reel__logo"), { autoAlpha: 1, y: 0 });
        tl.eventCallback("onUpdate", () => gsap.set(q(".reel__progress span"), { scaleX: tl.progress() }));
      }

      const run = (on) => {
        const go = on && !held.current;
        if (tl) go ? tl.play() : tl.pause();
        if (media.current) go ? media.current.play().catch(() => {}) : media.current.pause();
      };

      if (reduce) {
        held.current = true;
        setPlaying(false);
        tl?.progress(0.12).pause();
      }
      ScrollTrigger.create({ trigger: ref.current, start: "top bottom", end: "bottom top", onToggle: (s) => run(s.isActive) });
      ref.current.toggle = () => {
        held.current = !held.current;
        setPlaying(!held.current);
        run(ScrollTrigger.isInViewport(ref.current));
      };
    },
    { scope: ref }
  );

  return (
    <figure className={`board reel${playing ? "" : " is-paused"}`} ref={ref}>
      <div className="board__head">
        <span>{site.name} showreel</span>
        <button className="reel__toggle" type="button" onClick={() => ref.current.toggle()} aria-pressed={!playing}>
          {playing ? "Pause" : "Play"}
        </button>
      </div>
      {site.showreel ? (
        <video ref={media} className="reel__video" src={site.showreel} muted loop playsInline preload="metadata" />
      ) : (
        <div className="reel__stage" aria-hidden="true">
          <div className="reel__logo"><Logo /></div>
          <div className="reel__words">
            <span className="reel__word">Brand.</span>
            <span className="reel__word reel__word--accent">Motion.</span>
            <span className="reel__word">Web.</span>
          </div>
          <div className="reel__tiles">
            <span className="reel__tile reel__tile--swatch"><span className="sw sw--accent" /><span className="sw sw--cool" /><span className="sw sw--ink" /></span>
            <span className="reel__tile reel__tile--type"><span>Aa</span></span>
            <span className="reel__tile reel__tile--btn"><span className="mini mini--primary">Book a call</span></span>
            <span className="reel__tile reel__tile--orb"><span>Motion</span></span>
            <span className="reel__tile reel__tile--bars"><i /><i /><i /><i /></span>
            <span className="reel__tile reel__tile--toggle"><span /></span>
          </div>
        </div>
      )}
      <div className="reel__progress"><span /></div>
    </figure>
  );
}
