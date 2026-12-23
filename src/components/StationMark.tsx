"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, type ComponentProps } from "react";
import { hintStation, setStation, type Station } from "@/lib/station";

/** Put on a page: the 3D desk's camera flies to `at` when the page opens. */
export function StationMark({ at }: { at: Station }) {
  useLayoutEffect(() => setStation(at), [at]);
  return null;
}

/**
 * A section with its own object on the desk; the camera moves there while the
 * section crosses the upper middle of the reading area. On touch screens it is also
 * marked `data-inview`, which plays its cover (`card-hover:` in globals.css).
 */
export function StationSection({ at, ...props }: { at: Station } & ComponentProps<"section">) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const touch = matchMedia("(hover: none)").matches;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setStation(at);
        if (touch) el.toggleAttribute("data-inview", entry.isIntersecting);
      },
      // a thin line at 45% of the screen: a section jumped to is on it
      { rootMargin: "-45% 0px -54% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [at]);
  return <section ref={ref} id={at} {...props} />;
}

/** A link whose object hops on the desk when the link is pointed at. */
export function StationLink({ to, ...props }: { to: Station } & ComponentProps<typeof Link>) {
  const hint = () => hintStation(to);
  return <Link onPointerEnter={hint} onFocus={hint} {...props} />;
}
