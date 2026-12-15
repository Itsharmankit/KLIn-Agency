"use client";
import { gsap, MQ } from "@/lib/motion";
import MotionScope from "../shared/MotionScope";

function setup({ q, root }) {
  // Rows slide in opposite directions with scroll.
  gsap.matchMedia().add(MQ.motion, () => {
    q(".marquee__row").forEach((row, i) => {
      const from = i % 2 ? -30 : 0;
      gsap.fromTo(row, { xPercent: from }, {
        xPercent: from === 0 ? -30 : 0, ease: "none",
        scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true },
      });
    });
  });
}

export default function MarqueeMotion({ children }) {
  return <MotionScope setup={setup}>{children}</MotionScope>;
}
