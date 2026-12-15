"use client";
import { gsap, MQ } from "@/lib/motion";
import MotionScope from "../shared/MotionScope";

function setup({ q, root }) {
  // Items pop in.
  gsap.matchMedia().add(MQ.motion, () => {
    gsap.from(q(".faq__item"), {
      scale: 0.94, autoAlpha: 0, duration: 0.8, stagger: 0.08, ease: "power4.out",
      scrollTrigger: { trigger: root, start: "top 75%", toggleActions: "play none none reverse" },
    });
  });
}

export default function FAQMotion({ children }) {
  return <MotionScope setup={setup}>{children}</MotionScope>;
}
