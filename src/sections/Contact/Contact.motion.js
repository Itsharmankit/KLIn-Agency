"use client";
import { gsap, MQ } from "@/lib/motion";
import MotionScope from "../shared/MotionScope";

function setup({ q, root }) {
  // The panel grows into place (scale, so its text is never clipped).
  gsap.matchMedia().add(MQ.motion, () => {
    gsap.fromTo(q(".contact__panel")[0], { scale: 0.92 }, {
      scale: 1, ease: "none",
      scrollTrigger: { trigger: root, start: "top bottom", end: "top 40%", scrub: true },
    });
  });
}

export default function ContactMotion({ children }) {
  return <MotionScope setup={setup}>{children}</MotionScope>;
}
