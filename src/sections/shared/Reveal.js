"use client";
import { useRef } from "react";
import { gsap, SplitText, MQ, useGSAP } from "@/lib/motion";

// Section heading whose lines rise out of a mask when it scrolls into view, and sink back when scrolled away upward.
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
              scrollTrigger: { trigger: el, start: "top 88%", toggleActions: "play none none reverse" },
            }),
        });
      });
    },
    { scope: ref }
  );
  return <Tag ref={ref} className={className} data-reveal="">{children}</Tag>;
}
