"use client";
import { gsap, SplitText, MQ } from "@/lib/motion";
import MotionScope from "../shared/MotionScope";

function setup({ q, root }) {
  // Letters light up with scroll.
  gsap.matchMedia().add(MQ.motion, () => {
    SplitText.create(q(".statement__text")[0], {
      type: "words, chars",
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.chars, {
          opacity: 0.14,
          stagger: 0.05,
          ease: "none",
          scrollTrigger: { trigger: root, start: "top 75%", end: "bottom 45%", scrub: true },
        }),
    });
  });
}

export default function StatementMotion({ children }) {
  return <MotionScope setup={setup}>{children}</MotionScope>;
}
