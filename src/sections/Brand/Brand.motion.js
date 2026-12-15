"use client";
import { gsap, MQ } from "@/lib/motion";
import { LETTERS } from "@/components/Logo";
import MotionScope from "../shared/MotionScope";

function setup({ q }) {
  gsap.matchMedia().add(MQ.motion, () => {
    // Brand tiles wipe up into view, once.
    gsap.fromTo(q(".tile"), { clipPath: "inset(100% 0% 0% 0% round 20px)" }, {
      clipPath: "inset(0% 0% 0% 0% round 20px)", duration: 1.2, stagger: 0.12, ease: "power4.inOut",
      scrollTrigger: { trigger: q(".brand__grid")[0], start: "top 75%", once: true },
    });

    // Logo in motion: letters spread apart and settle with scroll.
    const tile = q(".tile--motion")[0];
    gsap.fromTo(q(LETTERS.map((l) => `.logo--spread .logo__${l}`).join(", ")), { x: (i) => (i - 1.5) * 28 }, {
      x: 0, ease: "none",
      scrollTrigger: { trigger: tile, start: "top bottom", end: "center center", scrub: true },
    });
    gsap.fromTo(q(".logo--spread .logo__dot"), { yPercent: -260 }, {
      yPercent: 0, ease: "power2.out",
      scrollTrigger: { trigger: tile, start: "top 80%", end: "center center", scrub: true },
    });
  });
}

export default function BrandMotion({ children }) {
  return <MotionScope setup={setup}>{children}</MotionScope>;
}
