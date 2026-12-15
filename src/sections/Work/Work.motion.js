"use client";
import { gsap, MQ } from "@/lib/motion";
import MotionScope from "../shared/MotionScope";

function setup({ q }) {
  const mm = gsap.matchMedia();

  // Earlier cards shrink back as the next one stacks over them (only where the cards stick).
  mm.add(`${MQ.wide} and ${MQ.motion}`, () => {
    const cards = q(".work__card");
    cards.slice(0, -1).forEach((card, i) => {
      gsap.to(card, {
        scale: 0.94, opacity: 0.55, ease: "none",
        scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top 30%", scrub: true },
      });
    });
  });

  mm.add(MQ.motion, () => {
    // Each project's visual drifts slightly inside its card.
    q(".work__visual .pv").forEach((el) =>
      gsap.fromTo(el, { y: 40 }, { y: -20, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } })
    );
    // Pellin: the Paid badge pops in.
    gsap.from(q(".pv-pellin__paid"), { scale: 0, duration: 0.6, ease: "back.out(3)", scrollTrigger: { trigger: q(".pv--pellin")[0], start: "top 65%", toggleActions: "play none none reverse" } });
    // Norrow: the route draws itself with scroll, then the stops light up.
    const route = q(".pv-norrow__route")[0];
    const norrow = q(".pv--norrow")[0];
    const len = route.getTotalLength();
    gsap.fromTo(route, { strokeDasharray: len, strokeDashoffset: len }, {
      strokeDashoffset: 0, ease: "none",
      scrollTrigger: { trigger: norrow, start: "top 80%", end: "center 40%", scrub: true },
    });
    gsap.from(q(".pv-norrow__stop"), { scale: 0, transformOrigin: "50% 50%", stagger: 0.15, duration: 0.5, ease: "back.out(3)", scrollTrigger: { trigger: norrow, start: "top 60%", toggleActions: "play none none reverse" } });
    // Keelby: chart bars grow.
    gsap.from(q(".pv-keelby__chart span"), { scaleY: 0, stagger: 0.06, duration: 0.8, ease: "power4.out", scrollTrigger: { trigger: q(".pv--keelby")[0], start: "top 65%", toggleActions: "play none none reverse" } });
  });
}

export default function WorkMotion({ children }) {
  return <MotionScope setup={setup}>{children}</MotionScope>;
}
