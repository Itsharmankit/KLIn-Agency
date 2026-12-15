"use client";
import { gsap, ScrollTrigger, MQ } from "@/lib/motion";
import MotionScope from "../shared/MotionScope";

function setup({ q, root }) {
  const stages = q(".stage");
  const tabs = q(".stages__tab");
  const setActive = (i) => {
    stages.forEach((el, n) => el.classList.toggle("is-active", n === i));
    tabs.forEach((el, n) => el.classList.toggle("is-active", n === i));
  };
  const mm = gsap.matchMedia();

  // Sticky stage: scroll progress picks the active stage (runs with reduced motion too; CSS drops the tween).
  mm.add(MQ.wide, () => {
    setActive(0);
    ScrollTrigger.create({
      trigger: root,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (s) => setActive(Math.min(Math.floor(s.progress * stages.length), stages.length - 1)),
    });
    return () => setActive(-1);
  });

  // Progress bar.
  mm.add(MQ.motion, () => {
    gsap.fromTo(q(".stages__bar")[0], { scaleX: 0 }, {
      scaleX: 1, ease: "none",
      scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: true },
    });
  });
}

export default function StagesMotion({ children }) {
  return <MotionScope setup={setup}>{children}</MotionScope>;
}
