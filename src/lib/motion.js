"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

// Media queries shared by every motion module. The CSS @media (min-width: 60rem) and (min-height: 40rem) rules mirror MQ.wide.
export const MQ = {
  wide: "(min-width: 60rem) and (min-height: 40rem)",
  motion: "(prefers-reduced-motion: no-preference)",
  reduce: "(prefers-reduced-motion: reduce)",
};

export { gsap, ScrollTrigger, SplitText, useGSAP };
