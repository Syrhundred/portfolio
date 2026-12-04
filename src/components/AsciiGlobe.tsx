"use client";

import { useEffect, useRef, useState } from "react";
import { HOME } from "@/data/earth";
import { frame, HOME_LON } from "@/lib/globe";
import { useTheme } from "@/lib/useTheme";

/*
 * The header globe: `frame()` from src/lib/globe.ts, turning slowly.
 *
 * The first frame (Kazakhstan facing the viewer) renders on the server, so the
 * page does not jump on hydration. It holds still with reduced motion and
 * pauses while off screen.
 */

const TICK_MS = 80;
const STEP = (0.6 * Math.PI) / 180; // a full turn every ~48 s

const layer =
  "col-start-1 row-start-1 m-0 font-[inherit] text-[1.16cqw] leading-[1.276cqw] whitespace-pre";

export function AsciiGlobe() {
  const [center, setCenter] = useState(HOME_LON);
  const dark = useTheme() === "dark";
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !box.current) {
      return;
    }
    let spinId: ReturnType<typeof setInterval> | undefined;
    const io = new IntersectionObserver(([entry]) => {
      clearInterval(spinId);
      if (entry.isIntersecting) {
        spinId = setInterval(() => setCenter((c) => c - STEP), TICK_MS);
      }
    });
    io.observe(box.current);
    return () => {
      io.disconnect();
      clearInterval(spinId);
    };
  }, []);

  const { land, sea, pin } = frame(center, dark);

  return (
    <div
      ref={box}
      role="img"
      aria-label={`ASCII globe turning slowly, ${HOME.name} marked`}
      className="@container relative flex aspect-[3/2] w-full max-w-[480px] items-center justify-center overflow-hidden select-none"
    >
      <div aria-hidden className="grid">
        <pre className={`${layer} text-tab-off`}>{sea}</pre>
        <pre className={`${layer} text-ink`}>{land}</pre>
        <pre className={`${layer} font-bold text-pin [text-shadow:0_0_0.8cqw_var(--pin)] motion-safe:animate-pulse`}>
          {pin}
        </pre>
      </div>
    </div>
  );
}
