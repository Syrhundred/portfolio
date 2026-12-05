"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

/**
 * ← and → on a case page go to the previous and next case study. Ignored
 * with modifier keys (browser shortcuts), while typing, and while the ⌘K
 * palette is open.
 */
export function CaseKeys({ prev, next }: { prev: string; next: string }) {
  const router = useRouter();

  useEffect(() => {
    router.prefetch(prev);
    router.prefetch(next);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey || e.defaultPrevented) return;
      const target = e.target as HTMLElement;
      if (target.closest("input, textarea, [contenteditable], dialog[open]")) return;
      router.push(e.key === "ArrowLeft" ? prev : next);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [router, prev, next]);

  return null;
}
