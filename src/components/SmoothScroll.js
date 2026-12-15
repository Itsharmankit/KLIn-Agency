"use client";
import { useEffect, useRef } from "react";
import { ReactLenis, useLenis } from "lenis/react";
import "lenis/dist/lenis.css";
import { gsap, ScrollTrigger, MQ } from "@/lib/motion";

function Sync() {
  const lenis = useLenis(ScrollTrigger.update);
  useEffect(() => {
    // Reduced motion: keep native scrolling. The instance only exists after mount.
    if (matchMedia(MQ.reduce).matches) lenis?.destroy();
  }, [lenis]);
  return null;
}

export default function SmoothScroll({ children }) {
  const ref = useRef(null);
  useEffect(() => {
    const update = (time) => ref.current?.lenis?.raf(time * 1000);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);
    // Fonts change line breaks: re-measure every trigger once they load.
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => gsap.ticker.remove(update);
  }, []);
  return (
    <ReactLenis root ref={ref} options={{ autoRaf: false, lerp: 0.09, wheelMultiplier: 0.8, anchors: true }}>
      <Sync />
      {children}
    </ReactLenis>
  );
}
