"use client";
import { useEffect, useRef, useState } from "react";

/** Counts from 0 to `end` once the element scrolls into view. */
export function useCountUp(end: number, duration = 900) {
  const ref = useRef<HTMLElement | null>(null);
  const [value, setValue] = useState(end); // final number in the HTML for crawlers

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      setValue(0);
      const start = performance.now();
      const step = (now: number) => {
        const p = Math.min(1, (now - start) / duration);
        setValue(Math.round(end * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [end, duration]);

  return { ref, value };
}
