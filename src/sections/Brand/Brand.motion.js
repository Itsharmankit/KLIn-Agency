"use client";
import { gsap, MQ } from "@/lib/motion";
import { LETTERS } from "@/components/Logo";
import MotionScope from "../shared/MotionScope";

function setup({ q }) {
  gsap.matchMedia().add(MQ.motion, () => {
    // Brand tiles wipe up into view, and back down when scrolled past upward.
    gsap.fromTo(q(".tile"), { clipPath: "inset(100% 0% 0% 0% round 20px)" }, {
      clipPath: "inset(0% 0% 0% 0% round 20px)", duration: 1.2, stagger: 0.12, ease: "power4.inOut",
      scrollTrigger: { trigger: q(".brand__grid")[0], start: "top 75%", toggleActions: "play none none reverse" },
    });

    // Business card tilts and lifts with scroll.
    gsap.fromTo(q(".tile--card .card"), { rotation: -12, y: 40 }, {
      rotation: 4, y: -10, ease: "none",
      scrollTrigger: { trigger: q(".tile--card")[0], start: "top bottom", end: "bottom top", scrub: true },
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
