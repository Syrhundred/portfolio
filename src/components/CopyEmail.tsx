"use client";

import { useEffect, useId, useRef, useState } from "react";

/**
 * The email address as a link that copies itself: a click puts the address on
 * the clipboard and shows `copied` in its place for a moment. `hint` labels
 * it on hover. Where the
 * clipboard is unavailable the click falls through to the `mailto:` link.
 */
export function CopyEmail({
  email,
  hint,
  copied,
  className,
}: {
  email: string;
  hint: string;
  copied: string;
  className?: string;
}) {
  const [done, setDone] = useState(false);
  const hintId = useId();
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <a
      href={`mailto:${email}`}
      aria-describedby={hintId}
      className={`group relative ${className ?? ""}`}
      onClick={(event) => {
        // Modified clicks keep their usual meaning (new window, etc.).
        if (!navigator.clipboard || event.metaKey || event.ctrlKey || event.shiftKey) return;
        event.preventDefault();
        navigator.clipboard.writeText(email).then(
          () => {
            setDone(true);
            clearTimeout(timer.current);
            timer.current = setTimeout(() => setDone(false), 1600);
          },
          () => {
            window.location.href = `mailto:${email}`;
          },
        );
      }}
    >
      <span aria-live="polite">{done ? `${copied} ✓` : email.toUpperCase()}</span>
      {/* A small label above the address on hover or keyboard focus; touch
          screens skip it and go straight to COPIED. */}
      <span
        id={hintId}
        className={`pointer-events-none absolute bottom-full left-1/2 mb-1.5 -translate-x-1/2 translate-y-0.5 border border-ink bg-paper px-1.5 py-[3px] text-[13px] leading-none tracking-[0.4px] whitespace-nowrap text-ink no-underline opacity-0 transition-[opacity,translate] duration-150 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 ${done ? "invisible" : ""}`}
      >
        {hint}
      </span>
    </a>
  );
}
