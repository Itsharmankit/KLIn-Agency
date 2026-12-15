"use client";
import { gsap, MQ } from "@/lib/motion";
import { LETTERS } from "@/components/Logo";
import MotionScope from "../shared/MotionScope";

function setup({ q, root }) {
  // Logo letters start stretched tall and settle as the footer scrolls in; scrolling up stretches them again.
  gsap.matchMedia().add(MQ.motion, () => {
    gsap.fromTo(q(LETTERS.map((l) => `.logo__${l}`).join(", ")), { scaleY: 2.2, scaleX: 0.8, transformOrigin: "50% 100%" }, {
      scaleY: 1, scaleX: 1, stagger: 0.1, ease: "none",
      scrollTrigger: { trigger: root, start: "top bottom", end: "bottom bottom", scrub: true },
    });
    // "studio" warms from grey to the accent orange as the page reaches its end.
    const css = getComputedStyle(root);
    gsap.fromTo(root.querySelector(".footer__big"), { color: css.getPropertyValue("--color-rule-2").trim() }, {
      color: css.getPropertyValue("--color-accent").trim(), ease: "none",
      scrollTrigger: { trigger: root, start: "top 60%", end: "bottom bottom", scrub: true },
    });
  });
}

export default function FooterMotion({ children }) {
  return <MotionScope setup={setup}>{children}</MotionScope>;
}
