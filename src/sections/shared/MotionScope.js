"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/motion";

// Runs one section's animation, scoped to that section. setup({ q, root }) gets a selector
// limited to the section and the section element itself; it may return a cleanup function.
export default function MotionScope({ setup, children }) {
  const ref = useRef(null);
  useGSAP(() => setup({ q: gsap.utils.selector(ref), root: ref.current.parentElement }), { scope: ref });
  return <div ref={ref} className="motion-scope">{children}</div>;
}
