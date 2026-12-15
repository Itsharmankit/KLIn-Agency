"use client";
import { gsap, MQ } from "@/lib/motion";
import MotionScope from "../shared/MotionScope";

function setup({ q }) {
  // Service cards fly in.
  gsap.matchMedia().add(MQ.motion, () => {
    gsap.from(q(".service"), {
      y: 60, autoAlpha: 0, duration: 1.1, stagger: 0.08, ease: "power4.out",
      scrollTrigger: { trigger: q(".bento")[0], start: "top 80%", once: true },
    });
  });
}

export default function ServicesMotion({ children }) {
  return <MotionScope setup={setup}>{children}</MotionScope>;
}
