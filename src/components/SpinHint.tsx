"use client";

import { useSyncExternalStore } from "react";
import { hasSpun, onSpun } from "@/lib/spun";

/** "← SPIN ME →" at the bottom of the 3D desk, until its first drag. */
export function SpinHint({ children }: { children: string }) {
  const spun = useSyncExternalStore(onSpun, hasSpun, () => true);
  return (
    <p
      aria-hidden
      className={`pointer-events-none absolute bottom-3 border border-ink bg-paper px-3 py-2 font-mono text-[11px] leading-none tracking-[0.5px] text-ink lg:bottom-6 transition-opacity ${
        spun ? "opacity-0 duration-300" : "opacity-100 delay-1000 duration-700"
      }`}
    >
      <span className="inline-block motion-safe:animate-nudge">{children}</span>
    </p>
  );
}

/** Easter egg for a hard fling. Each new `count` remounts it to replay. */
export function Whee({ count }: { count: number }) {
  if (count === 0) return null;
  return (
    <p
      key={count}
      aria-hidden
      className="font-display pointer-events-none absolute top-[8%] text-[15px] tracking-normal text-pin [text-shadow:0_0_8px_var(--pin)] animate-whee"
    >
      WHEEE!
    </p>
  );
}
