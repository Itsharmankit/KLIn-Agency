"use client";
import { useRef } from "react";
import { gsap, SplitText, MQ, useGSAP } from "@/lib/motion";

// Section heading whose lines rise out of a mask once, when it scrolls into view.
export default function Reveal({ as: Tag = "h2", className, children }) {
  const ref = useRef(null);
  useGSAP(
    () => {
      const el = ref.current;
      gsap.matchMedia().add(MQ.motion, () => {
        SplitText.create(el, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 105, duration: 1, stagger: 0.08, ease: "power4.out",
              scrollTrigger: { trigger: el, start: "top 88%", once: true },
            }),
        });
      });
    },
    { scope: ref }
  );
  return <Tag ref={ref} className={className} data-reveal="">{children}</Tag>;
}
