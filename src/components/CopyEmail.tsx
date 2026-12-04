"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The email address as a link that copies itself: a click puts the address on
 * the clipboard and shows `copied` in its place for a moment. Where the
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
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <a
      href={`mailto:${email}`}
      title={hint}
      className={className}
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
    </a>
  );
}
