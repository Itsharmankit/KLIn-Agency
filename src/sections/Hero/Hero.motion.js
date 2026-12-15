"use client";
import { gsap, SplitText, MQ } from "@/lib/motion";
import MotionScope from "../shared/MotionScope";

function setup({ q, root }) {
  gsap.matchMedia().add(MQ.motion, () => {
    // Headline lines rise out of a mask, then the rest settles in.
    const title = q(".hero__title")[0];
    gsap.set(title, { autoAlpha: 1 });
    SplitText.create(title, {
      type: "lines",
      mask: "lines",
      autoSplit: true,
      onSplit: (self) => gsap.from(self.lines, { yPercent: 105, duration: 1.1, stagger: 0.09, ease: "power4.out" }),
    });
    gsap.from(q(".hero__sub, .hero__actions"), { autoAlpha: 0, y: 16, duration: 0.9, delay: 0.35, stagger: 0.1, ease: "power3.out" });
    gsap.from(q(".float"), { autoAlpha: 0, scale: 0.85, duration: 1, delay: 0.5, stagger: 0.07, ease: "power3.out" });

    // Parallax: each floating card drifts at its own speed.
    q(".float").forEach((el) => {
      const speed = Number(el.dataset.speed || 1);
      gsap.to(el, {
        y: -220 * speed,
        rotation: (Number(el.dataset.rot) || 0) * 2,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
      });
    });

    // The showreel board grows to full size as it scrolls in.
    const board = q(".reel-wrap")[0].firstElementChild;
    gsap.fromTo(board, { scale: 0.86, y: 40 }, {
      scale: 1, y: 0, ease: "none",
      scrollTrigger: { trigger: board, start: "top bottom", end: "center center", scrub: true },
    });
  });
}

export default function HeroMotion({ children }) {
  return <MotionScope setup={setup}>{children}</MotionScope>;
}
