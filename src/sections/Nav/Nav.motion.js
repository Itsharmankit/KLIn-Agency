"use client";
import { ScrollTrigger } from "@/lib/motion";
import MotionScope from "../shared/MotionScope";

function setup({ q, root }) {
  // Nav hides on scroll down, returns on scroll up.
  ScrollTrigger.create({
    start: 160,
    end: "max",
    onUpdate: (s) => root.classList.toggle("is-hidden", s.direction === 1),
    onLeaveBack: () => root.classList.remove("is-hidden"),
  });

  // Phone menu closes once a link is picked.
  const menu = q(".nav__menu")[0];
  const closeMenu = (e) => { if (e.target.closest("a")) menu.open = false; };
  menu.addEventListener("click", closeMenu);
  return () => menu.removeEventListener("click", closeMenu);
}

export default function NavMotion({ children }) {
  return <MotionScope setup={setup}>{children}</MotionScope>;
}
