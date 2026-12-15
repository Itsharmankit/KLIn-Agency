"use client";
import { gsap, SplitText, MQ } from "@/lib/motion";
import MotionScope from "../shared/MotionScope";

function setup({ q, root }) {
  gsap.matchMedia().add(MQ.motion, () => {
    // Entrance: waits for the web font so the headline is split once, on its final line breaks,
    // then runs as one timeline a frame later, after the post-font ScrollTrigger refresh.
    const title = q(".hero__title")[0];
    let tl, played = false, cancelled = false;
    document.fonts.ready.then(() => requestAnimationFrame(() => {
      if (cancelled) return;
      tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      gsap.set([title, q(".hero__sub, .hero__actions, .floats")], { autoAlpha: 1 });
      SplitText.create(title, {
        type: "lines",
        mask: "lines",
        autoSplit: true,
        // Re-splits after a resize keep the lines where they are; only the first split animates.
        onSplit: (self) => {
          if (played) return;
          played = true;
          // Return only the line tween: a later re-split reverts it, and must not revert the rest of the timeline.
          const lines = gsap.from(self.lines, { yPercent: 105, duration: 1.1, stagger: 0.09, ease: "power4.out", force3D: true });
          tl.add(lines, 0);
          return lines;
        },
      });
      tl.from(q(".hero__sub, .hero__actions"), { autoAlpha: 0, y: 16, duration: 0.9, stagger: 0.1 }, 0.3)
        .from(q(".float"), { autoAlpha: 0, scale: 0.85, duration: 1, stagger: 0.07, force3D: true }, 0.45);
    }));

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
    return () => { cancelled = true; tl?.kill(); };
  });
}

export default function HeroMotion({ children }) {
  return <MotionScope setup={setup}>{children}</MotionScope>;
}
