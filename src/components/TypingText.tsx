"use client";
import { useEffect, useState } from "react";

/** Types each phrase, pauses, deletes it, then moves to the next. */
export default function TypingText({ words }: { words: string[] }) {
  const [text, setText] = useState("");
  useEffect(() => {
    let wi = 0, ci = 0, del = false, t: ReturnType<typeof setTimeout>;
    const step = () => {
      const w = words[wi];
      setText(w.slice(0, ci));
      if (!del && ci < w.length) { ci++; t = setTimeout(step, 70); }
      else if (!del) { del = true; t = setTimeout(step, 1600); }
      else if (ci > 0) { ci--; t = setTimeout(step, 35); }
      else { del = false; wi = (wi + 1) % words.length; t = setTimeout(step, 300); }
    };
    step();
    return () => clearTimeout(t);
  }, [words]);
  return (
    <span>
      {text}
      <span style={{ display: "inline-block", width: 2, height: "1em", background: "var(--coral)", verticalAlign: -3, marginLeft: 3, animation: "blink 1s steps(1) infinite" }} />
      <style>{`@keyframes blink{50%{opacity:0}}`}</style>
    </span>
  );
}
