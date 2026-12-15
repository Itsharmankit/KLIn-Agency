"use client";
import { gsap, MQ } from "@/lib/motion";
import MotionScope from "../shared/MotionScope";

function setup({ q, root }) {
  gsap.matchMedia().add(MQ.motion, () => {
    gsap.from(q(".number"), {
      y: 60, autoAlpha: 0, duration: 1, stagger: 0.1, ease: "power4.out",
      scrollTrigger: { trigger: root, start: "top 80%", toggleActions: "play none none reverse" },
    });
    q(".number__n").forEach((el, i) => {
      const [, n, unit] = el.textContent.match(/^(\d+)(.*)$/);
      const v = { n: 0 };
      gsap.to(v, {
        n: +n, duration: 1.6, delay: i * 0.1, ease: "power3.out",
        onUpdate: () => { el.textContent = Math.round(v.n) + unit; },
        scrollTrigger: { trigger: root, start: "top 80%", toggleActions: "play none none reverse" },
      });
    });
  });
}

export default function NumbersMotion({ children }) {
  return <MotionScope setup={setup}>{children}</MotionScope>;
}
