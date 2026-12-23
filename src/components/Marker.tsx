"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** Stagger for consecutive marks in one line, so they draw one after another. */
const delays = ["delay-0", "delay-[450ms]", "delay-[900ms]"];

/**
 * A highlighter stroke behind a key phrase. It draws in from left to right,
 * once, when the phrase first comes into view — a timed transition rather than
 * one tied to scroll position, so it is visible however fast the page scrolls.
 * With reduced motion the stroke is simply there.
 */
export function Marker({ children, index }: { children: ReactNode; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <mark
      ref={ref}
      data-shown={shown || undefined}
      className={`bg-transparent bg-linear-to-r from-marker to-marker bg-size-[0%_var(--marker-h)] bg-left-bottom bg-no-repeat text-ink [box-decoration-break:clone] transition-[background-size,color] duration-[1100ms] data-shown:text-marker-ink motion-reduce:text-marker-ink ease-[cubic-bezier(0.3,0.7,0.2,1)] data-shown:bg-size-[100%_var(--marker-h)] motion-reduce:bg-size-[100%_var(--marker-h)] motion-reduce:transition-none ${delays[Math.min(index, delays.length - 1)]}`}
    >
      {children}
    </mark>
  );
}
