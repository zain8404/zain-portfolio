"use client";
import { useEffect, useRef, useState } from "react";
import { site } from "@/data/site";
import styles from "./IdCard.module.css";

type P = { x: number; y: number; ox: number; oy: number };

const SEGMENTS = 9;
const SEG = 20;           // lanyard segment length (px)
const CARD_W = 290;
const CARD_H = 430;
const GRAVITY = 0.55;
const DAMP = 0.985;

/** Hanging ID badge on a lanyard: swings with physics, can be dragged and thrown, click to flip. */
export default function IdCard() {
  const stage = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const strap = useRef<SVGPathElement>(null);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    const st = stage.current, el = card.current, path = strap.current;
    if (!st || !el || !path) return;

    let w = st.clientWidth;
    const anchor = () => ({ x: w / 2, y: 0 });
    const pts: P[] = [];
    const init = () => {
      w = st.clientWidth;
      pts.length = 0;
      const a = anchor();
      for (let i = 0; i <= SEGMENTS; i++) {
        // start slightly to one side so it swings in on load
        const x = a.x + i * 6, y = a.y + i * SEG;
        pts.push({ x, y, ox: x, oy: y });
      }
      const last = pts[SEGMENTS];
      pts.push({ x: last.x + 40, y: last.y + CARD_H / 2, ox: last.x + 40, oy: last.y + CARD_H / 2 }); // card centre
    };
    init();

    let drag = false, grabDX = 0, grabDY = 0, px = 0, py = 0, downX = 0, downY = 0, moved = 0;
    let lastPX = 0, lastPY = 0, lastT = 0, raf = 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const local = (cx: number, cy: number) => {
      const r = st.getBoundingClientRect();
      return { x: cx - r.left, y: cy - r.top };
    };

    const onDown = (e: PointerEvent) => {
      e.preventDefault();
      const p = local(e.clientX, e.clientY);
      const c = pts[SEGMENTS + 1];
      drag = true; grabDX = c.x - p.x; grabDY = c.y - p.y;
      px = p.x; py = p.y; downX = e.clientX; downY = e.clientY; moved = 0;
      el.setPointerCapture(e.pointerId);
      el.classList.add(styles.grabbing);
    };
    const onMove = (e: PointerEvent) => {
      const p = local(e.clientX, e.clientY);
      const now = performance.now();
      if (drag) {
        px = p.x; py = p.y;
        moved = Math.max(moved, Math.hypot(e.clientX - downX, e.clientY - downY));
      } else if (!reduced && lastT) {
        // cursor "wind": brushing past the card nudges it
        const c = pts[SEGMENTS + 1];
        const dist = Math.hypot(p.x - c.x, p.y - c.y);
        if (dist < 260) {
          const dt = Math.max(16, now - lastT);
          const vx = ((p.x - lastPX) / dt) * 16, vy = ((p.y - lastPY) / dt) * 16;
          const k = 0.06 * (1 - dist / 260);
          c.ox -= vx * k; c.oy -= vy * k * 0.5;
        }
      }
      lastPX = p.x; lastPY = p.y; lastT = now;
    };
    const onUp = (e: PointerEvent) => {
      if (!drag) return;
      drag = false;
      el.classList.remove(styles.grabbing);
      try { el.releasePointerCapture(e.pointerId); } catch {}
      if (moved < 6) setFlipped((f) => !f);
    };

    const step = (now: number) => {
      const a = anchor();
      // idle breeze
      if (!drag && !reduced) pts[SEGMENTS + 1].ox -= Math.sin(now / 1600) * 0.04;

      for (let i = 1; i < pts.length; i++) {
        const p = pts[i];
        const vx = (p.x - p.ox) * DAMP, vy = (p.y - p.oy) * DAMP;
        p.ox = p.x; p.oy = p.y;
        p.x += vx; p.y += vy + GRAVITY;
      }
      const c = pts[SEGMENTS + 1];
      if (drag) {
        const tx = px + grabDX, ty = py + grabDY;
        c.x += (tx - c.x) * 0.5; c.y += (ty - c.y) * 0.5;
      }
      pts[0].x = a.x; pts[0].y = a.y; pts[0].ox = a.x; pts[0].oy = a.y;

      for (let k = 0; k < 14; k++) {
        for (let i = 0; i < pts.length - 1; i++) {
          const p1 = pts[i], p2 = pts[i + 1];
          const len = i === SEGMENTS ? CARD_H / 2 : SEG;
          const dx = p2.x - p1.x, dy = p2.y - p1.y;
          const d = Math.hypot(dx, dy) || 0.001;
          const diff = (d - len) / d;
          if (i === 0) { p2.x -= dx * diff; p2.y -= dy * diff; }
          else if (drag && i === SEGMENTS) { p1.x += dx * diff; p1.y += dy * diff; }
          else { p1.x += dx * diff * 0.5; p1.y += dy * diff * 0.5; p2.x -= dx * diff * 0.5; p2.y -= dy * diff * 0.5; }
        }
        pts[0].x = a.x; pts[0].y = a.y;
      }

      // keep the card roughly on screen
      const H = st.clientHeight;
      c.x = Math.max(-w * 0.6, Math.min(w * 1.6, c.x));
      c.y = Math.max(-H * 0.3, Math.min(H * 1.3, c.y));

      const top = pts[SEGMENTS];
      const ang = Math.atan2(c.y - top.y, c.x - top.x) - Math.PI / 2;
      const swing = (c.x - c.ox);
      el.style.transform =
        `translate(${(top.x - CARD_W / 2).toFixed(1)}px, ${top.y.toFixed(1)}px) rotate(${(ang * 180 / Math.PI).toFixed(2)}deg)`;
      el.style.setProperty("--tilt", `${Math.max(-25, Math.min(25, swing * 2)).toFixed(1)}deg`);

      let d = `M ${a.x} -600 L ${pts[0].x} ${pts[0].y}`;
      for (let i = 1; i <= SEGMENTS; i++) {
        const p0 = pts[i - 1], p1 = pts[i];
        d += ` Q ${p0.x} ${p0.y} ${((p0.x + p1.x) / 2).toFixed(1)} ${((p0.y + p1.y) / 2).toFixed(1)}`;
      }
      d += ` L ${top.x.toFixed(1)} ${top.y.toFixed(1)}`;
      path.setAttribute("d", d);
      raf = requestAnimationFrame(step);
    };

    el.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    const onResize = () => { const old = w; w = st.clientWidth; const dx = (w - old) / 2; pts.forEach((p) => { p.x += dx; p.ox += dx; }); };
    window.addEventListener("resize", onResize);
    raf = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div className={styles.stage} ref={stage}>
      <svg className={styles.svg} aria-hidden="true">
        <path ref={strap} className={styles.strap} />
      </svg>
      <div className={styles.card} ref={card} style={{ width: CARD_W, height: CARD_H }}
        role="button" tabIndex={0} aria-roledescription="ID card"
        onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setFlipped((f) => !f); } }}>
        <div className={styles.clip}><span /></div>
        <div className={`${styles.inner} ${flipped ? styles.flipped : ""}`}>
          {/* FRONT */}
          <div className={`${styles.face} ${styles.front}`}>
            <div className={styles.wave} />
            <div className={styles.slot} />
            <div className={styles.logo}><b>zain<span>.</span></b><small>Web · Mobile · AI</small></div>
            <div className={styles.photoRing}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/zain-ul-aabideen-badge.webp" width={132} height={132} fetchPriority="high" decoding="async" alt="Zain Ul Aabideen, Full-Stack MERN developer in Lahore" draggable={false} />
            </div>
            <p className={styles.name}>Zain Ul Aabideen</p>
            <p className={styles.job}>Full-Stack MERN Developer</p>
            <dl className={styles.info}>
              <div><dt>Experience:</dt><dd>1.5+ years</dd></div>
              <div><dt>Based:</dt><dd>Lahore, Pakistan</dd></div>
              <div><dt>Status:</dt><dd className={styles.ok}>● Available</dd></div>
            </dl>
            <div className={styles.barcode} />
            <p className={styles.url}>zain-portfolio-mocha.vercel.app</p>
          </div>
          {/* BACK */}
          <div className={`${styles.face} ${styles.back}`}>
            <div className={styles.slot} />
            <div className={styles.cornerTop} />
            <div className={styles.cornerBottom} />
            <div className={styles.logoBack}><b>zain<span>.</span></b></div>
            <p className={styles.backH}>What I build :</p>
            <ul>
              <li>Web apps, SaaS &amp; dashboards</li>
              <li>iOS &amp; Android mobile apps</li>
              <li>AI chatbots &amp; automation</li>
              <li>Shopify &amp; WordPress sites</li>
            </ul>
            <hr />
            <p className={styles.backH}>Contact :</p>
            <p><b>Email:</b> {site.email}</p>
            <p><b>Fiverr:</b> zain_dev_pro</p>
            <p><b>GitHub:</b> zain8404</p>
          </div>
        </div>
      </div>
      <p className={styles.hint}>Drag me around · click to flip</p>
    </div>
  );
}
