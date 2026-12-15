"use client";
import { gsap, MQ } from "@/lib/motion";
import MotionScope from "../shared/MotionScope";

function setup({ q, root }) {
  gsap.matchMedia().add(MQ.motion, () => {
    gsap.from(q(".number"), {
      y: 60, autoAlpha: 0, duration: 1, stagger: 0.1, ease: "power4.out",
      scrollTrigger: { trigger: root, start: "top 80%", once: true },
    });
  });
}

export default function NumbersMotion({ children }) {
  return <MotionScope setup={setup}>{children}</MotionScope>;
}
