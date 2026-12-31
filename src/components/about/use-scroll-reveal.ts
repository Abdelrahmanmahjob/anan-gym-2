"use client";

import { useEffect, useRef } from "react";

export function useScrollReveal(locale: string) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = ref.current;
    if (!section || !("IntersectionObserver" in window)) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;

    const elements = Array.from(section.querySelectorAll<HTMLElement>("[data-reveal]"));
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const element = entry.target as HTMLElement;
        element.dataset.revealVisible = "";
        observer.unobserve(element);
      }
    }, { threshold: 0.1, rootMargin: "0px 0px -6% 0px" });

    for (const element of elements) {
      element.dataset.revealReady = "";
      observer.observe(element);
    }

    const onMotionChange = () => {
      if (!motion.matches) return;
      observer.disconnect();
      for (const element of elements) {
        delete element.dataset.revealReady;
        delete element.dataset.revealVisible;
      }
    };
    motion.addEventListener("change", onMotionChange);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", onMotionChange);
      for (const element of elements) {
        delete element.dataset.revealReady;
        delete element.dataset.revealVisible;
      }
    };
  }, [locale]);

  return ref;
}
