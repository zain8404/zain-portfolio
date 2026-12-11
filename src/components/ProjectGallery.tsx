"use client";

import { useState } from "react";
import styles from "./Projects.module.css";

type Shot = { src: string; alt: string };

export default function ProjectGallery({ title, images }: { title: string; images: Shot[] }) {
  const [active, setActive] = useState(0);
  const main = images[active];
  return (
    <div className={styles.gallery}>
      <a href={main.src} target="_blank" rel="noopener noreferrer" className={styles.mainShot} aria-label={`Open ${main.alt} full size`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={main.src} alt={main.alt} className={styles.shot} loading="lazy" decoding="async" />
      </a>
      {images.length > 1 && (
        <div className={styles.thumbs} role="tablist" aria-label={`${title} screenshots`}>
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              role="tab"
              aria-selected={i === active}
              className={`${styles.thumb} ${i === active ? styles.thumbActive : ""}`}
              onClick={() => setActive(i)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img.src} alt="" loading="lazy" decoding="async" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
