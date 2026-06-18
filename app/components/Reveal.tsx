"use client";

import { useEffect, useRef, useState } from "react";

/* Lightweight in-view reveal (IntersectionObserver). Adds .is-in / .is-drawn. */
export default function Reveal({
  children,
  className = "",
  as: Tag = "div",
  draw = false,
  delay = 0,
}: {
  children?: React.ReactNode;
  className?: string;
  as?: React.ElementType;
  draw?: boolean;
  delay?: number;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setTimeout(() => setSeen(true), delay);
          io.disconnect();
        }
      },
      { threshold: 0.18, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [delay]);

  const base = draw ? "rule-draw" : "rise";
  const on = draw ? "is-drawn" : "is-in";

  return (
    <Tag ref={ref} className={`${base} ${seen ? on : ""} ${className}`}>
      {children}
    </Tag>
  );
}
