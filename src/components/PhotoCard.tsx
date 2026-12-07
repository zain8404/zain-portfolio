"use client";
import { useEffect, useRef } from "react";
import styles from "./PhotoCard.module.css";

/** 3D photo card that tilts toward the cursor, with a moving light glare and parallax layers. */
export default function PhotoCard() {
  const wrap = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = card.current, box = wrap.current;
    if (!el || !box) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0, last = performance.now();
    const set = (clientX: number, clientY: number) => {
      const r = box.getBoundingClientRect();
      const mx = r.left + r.width / 2, my = r.top + r.height / 2;
      // normalise each side separately so the card leans fully even when it sits off-centre
      const x = (clientX - mx) / Math.max(60, clientX < mx ? mx : window.innerWidth - mx);
      const y = (clientY - my) / Math.max(60, clientY < my ? my : window.innerHeight - my);
      tx = Math.max(-1, Math.min(1, x));
      ty = Math.max(-1, Math.min(1, y));
      last = performance.now();
    };
    const onMove = (e: PointerEvent) => set(e.clientX, e.clientY);
    const onTouch = (e: TouchEvent) => { const t = e.touches[0]; if (t) set(t.clientX, t.clientY); };

    const loop = (now: number) => {
      if (now - last > 2500) { // idle: gentle sway
        tx = Math.sin(now / 1400) * 0.45;
        ty = Math.cos(now / 1900) * 0.3;
      }
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      el.style.setProperty("--rx", `${(-cy * 20).toFixed(2)}deg`);
      el.style.setProperty("--ry", `${(cx * 24).toFixed(2)}deg`);
      el.style.setProperty("--gx", `${(50 + cx * 45).toFixed(1)}%`);
      el.style.setProperty("--gy", `${(50 + cy * 45).toFixed(1)}%`);
      el.style.setProperty("--px", `${(cx * -16).toFixed(1)}px`);
      el.style.setProperty("--py", `${(cy * -16).toFixed(1)}px`);
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("touchmove", onTouch, { passive: true });
    window.addEventListener("touchstart", onTouch, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("touchmove", onTouch);
      window.removeEventListener("touchstart", onTouch);
    };
  }, []);

  return (
    <div className={styles.stage} ref={wrap}>
      <div className={styles.card} ref={card}>
        <div className={styles.photoWrap}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/zain-card.svg" alt="Zain Ul Aabideen, Full-Stack MERN developer from Lahore" className={styles.photo} width={760} height={950} fetchPriority="high" />
        </div>
        <div className={styles.shade} />
        <div className={styles.glare} />
        <div className={styles.status}><span />Available for work</div>
        <div className={styles.name}>
          <b>Zain Ul Aabideen</b>
          <span>Full-Stack MERN Developer</span>
        </div>
        <div className={`${styles.chip} ${styles.c1}`}><i />React</div>
        <div className={`${styles.chip} ${styles.c2}`}><i className={styles.navy} />Node.js</div>
        <div className={`${styles.chip} ${styles.c3}`}><i />MongoDB</div>
        <div className={`${styles.chip} ${styles.c4}`}>★ 5.0 Fiverr</div>
      </div>
    </div>
  );
}
