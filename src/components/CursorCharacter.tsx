"use client";
import { useEffect, useRef, useState } from "react";
import styles from "./CursorCharacter.module.css";

/**
 * 9 frames of the woollen character, one per head direction.
 * The visible frame follows the pointer anywhere on the page, with a smooth
 * 3D tilt on top. When idle for 2.5s he looks around on his own.
 */
const FRAMES = ["c", "u", "d", "l", "r", "ul", "ur", "dl", "dr"] as const;
type Dir = (typeof FRAMES)[number];
const IDLE: Dir[] = ["l", "ul", "u", "ur", "r", "c", "dr", "d", "dl", "c"];

function dirFrom(nx: number, ny: number): Dir {
  const dz = 0.18;
  const h = nx < -dz ? "l" : nx > dz ? "r" : "";
  const v = ny < -dz ? "u" : ny > dz ? "d" : "";
  return ((v + h) || "c") as Dir;
}

export default function CursorCharacter() {
  const [dir, setDir] = useState<Dir>("c");
  const box = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let tgtX = 0, tgtY = 0, rx = 0, ry = 0;
    let lastMove = 0, idleT = 0, idleI = 0, raf = 0;

    const look = (x: number, y: number) => {
      const r = box.current?.getBoundingClientRect();
      if (!r) return;
      const cx = r.left + r.width / 2, cy = r.top + r.height * 0.38;
      const sx = Math.max(r.width * 0.6, window.innerWidth * 0.35);
      const sy = Math.max(r.height * 0.6, window.innerHeight * 0.35);
      const nx = Math.max(-1, Math.min(1, (x - cx) / sx));
      const ny = Math.max(-1, Math.min(1, (y - cy) / sy));
      tgtX = nx; tgtY = ny;
      setDir(dirFrom(nx, ny));
    };
    const onPointer = (e: PointerEvent) => { lastMove = performance.now(); look(e.clientX, e.clientY); };
    const onTouch = (e: TouchEvent) => { const t = e.touches[0]; if (t) { lastMove = performance.now(); look(t.clientX, t.clientY); } };

    const tick = (now: number) => {
      if (now - lastMove > 2500 && now - idleT > 700) {
        idleT = now;
        const d = IDLE[idleI++ % IDLE.length];
        setDir(d);
        tgtX = d.includes("l") ? -0.6 : d.includes("r") ? 0.6 : 0;
        tgtY = d.includes("u") ? -0.6 : d.includes("d") ? 0.6 : 0;
      }
      rx += (tgtX - rx) * 0.08;
      ry += (tgtY - ry) * 0.08;
      if (inner.current) {
        inner.current.style.transform =
          `perspective(900px) rotateY(${rx * 10}deg) rotateX(${-ry * 8}deg) translate(${rx * 14}px, ${ry * 10}px)`;
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("touchstart", onTouch, { passive: true });
    window.addEventListener("touchmove", onTouch, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("touchstart", onTouch);
      window.removeEventListener("touchmove", onTouch);
    };
  }, []);

  return (
    <div className={styles.wrap}>
      <div className={styles.glow} aria-hidden />
      <div ref={box} className={styles.char}>
        <div ref={inner} className={styles.inner}>
          {FRAMES.map((f) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={f}
              src={`/character/${f}.svg`}
              alt={f === "c" ? "Zain Ul Aabideen, Full-Stack MERN developer, as a knitted 3D character" : ""}
              className={`${styles.frame} ${dir === f ? styles.on : ""}`}
              draggable={false}
            />
          ))}
        </div>
      </div>
      <div className={styles.bubble}>Move your mouse, I&apos;ll follow 👀</div>
      <div className={`${styles.chip} ${styles.a}`}>React</div>
      <div className={`${styles.chip} ${styles.b}`}>Node.js</div>
      <div className={`${styles.chip} ${styles.c}`}>MongoDB</div>
    </div>
  );
}
