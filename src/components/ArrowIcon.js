"use client";
import { useRef } from "react";
import { gsap, MQ, useGSAP } from "@/lib/motion";
import "./ArrowIcon.css";

// Arrow that draws out through the top-right and back in from the bottom-left when its link is hovered.
export default function ArrowIcon({ withCircle = true }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const paths = gsap.utils.toArray(ref.current.querySelectorAll("path"));
      const len = paths.map((p) => p.getTotalLength());
      paths.forEach((p, i) => gsap.set(p, { strokeDasharray: len[i], strokeDashoffset: 0 }));
      const host = ref.current.closest("a, button");
      if (!host || matchMedia(MQ.reduce).matches) return;

      const enter = () =>
        gsap.timeline({ overwrite: true })
          .to(paths, { strokeDashoffset: (i) => -len[i], duration: 0.3, ease: "power2.in", overwrite: true })
          .set(paths, { strokeDashoffset: (i) => len[i] })
          .to(paths, { strokeDashoffset: 0, duration: 0.4, ease: "power3.out", stagger: 0.05 });
      const leave = () => gsap.to(paths, { strokeDashoffset: 0, duration: 0.3, ease: "power2.out", overwrite: true });

      host.addEventListener("pointerenter", enter);
      host.addEventListener("focus", enter);
      host.addEventListener("pointerleave", leave);
      return () => {
        host.removeEventListener("pointerenter", enter);
        host.removeEventListener("focus", enter);
        host.removeEventListener("pointerleave", leave);
      };
    },
    { scope: ref }
  );

  return (
    <span ref={ref} className={`arrow${withCircle ? " arrow--circle" : ""}`} aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M6 18L18 6" />
        <path d="M18 6H9" />
        <path d="M18 6V15" />
      </svg>
    </span>
  );
}
