"use client";
import { useEffect, useRef } from "react";
import styles from "./CustomCursor.module.css";

/** Small coral dot that follows the mouse and grows over links and cards. */
export default function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = dot.current;
    if (!el) return;
    const move = (e: PointerEvent) => { el.style.left = `${e.clientX}px`; el.style.top = `${e.clientY}px`; };
    const over = (e: PointerEvent) => {
      const t = e.target as HTMLElement;
      el.classList.toggle(styles.big, !!t.closest("a, button, [data-hover]"));
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    return () => { window.removeEventListener("pointermove", move); window.removeEventListener("pointerover", over); };
  }, []);
  return <div ref={dot} className={styles.cursor} aria-hidden />;
}
