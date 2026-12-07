"use client";
import { useCountUp } from "@/hooks/useCountUp";
import styles from "./Sections.module.css";

export default function StatCard({ value, suffix, text, label }: { value?: number; suffix?: string; text?: string; label: string }) {
  const { ref, value: v } = useCountUp(value ?? 0);
  return (
    <div className={styles.stat} ref={ref as React.RefObject<HTMLDivElement>}>
      <b>{text ?? `${v}${suffix ?? ""}`}</b>
      <span>{label}</span>
    </div>
  );
}
