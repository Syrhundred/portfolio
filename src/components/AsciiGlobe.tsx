"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { HOME } from "@/data/earth";
import { frame, HOME_LON } from "@/lib/globe";
import { useTheme } from "@/lib/useTheme";

/*
 * The header globe: `frame()` from src/lib/globe.ts, turning slowly.
 *
 * The first frame (Kazakhstan facing the viewer) renders on the server, so the
 * page does not jump on hydration. It can be dragged sideways to spin it; let
 * go mid-drag and it keeps the fling, then eases back into the slow turn. It
 * pauses while off screen; with reduced motion it only moves while dragged.
 */

const TICK_MS = 80; // the idle turn steps at this rate, like a terminal redraw
const AUTO = -(0.6 * Math.PI) / 180 / TICK_MS; // rad/ms: a full turn every ~48 s
const FRICTION = 0.996; // per ms: a fling fades to the idle turn in ~1 s
const MAX_FLING = 0.02; // rad/ms
const WHEE = 0.008; // rad/ms (~1200 px/s on desktop): a fling this hard gets a cheer

/* "Has this visitor spun the globe yet?", kept across visits so the hint
   only teaches once. The server answers "yes": no hint in the HTML, it fades
   in after hydration for first-timers. */
const SPUN_KEY = "globe-spun";
const SPUN_EVENT = "globespun";
function onSpun(cb: () => void) {
  window.addEventListener(SPUN_EVENT, cb);
  return () => window.removeEventListener(SPUN_EVENT, cb);
}
let spunNow = false; // covers browsers where storage is unavailable
function hasSpun() {
  if (spunNow) return true;
  try {
    return localStorage.getItem(SPUN_KEY) === "1";
  } catch {
    return false;
  }
}
function markSpun() {
  spunNow = true;
  try {
    localStorage.setItem(SPUN_KEY, "1");
  } catch {
    // storage unavailable: the hint stays hidden until the next page load
  }
  window.dispatchEvent(new Event(SPUN_EVENT));
}

const layer =
  "col-start-1 row-start-1 m-0 font-[inherit] text-[1.16cqw] leading-[1.276cqw] whitespace-pre";

export function AsciiGlobe({ hint }: { hint: string }) {
  const [center, setCenter] = useState(HOME_LON);
  const dark = useTheme() === "dark";
  const box = useRef<HTMLDivElement>(null);
  const spun = useSyncExternalStore(onSpun, hasSpun, () => true);
  // Counts hard flings; each new value remounts the cheer to replay it.
  const [whee, setWhee] = useState(0);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const idle = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : AUTO;

    let angle = HOME_LON;
    let velocity = idle;
    let dragging = false;
    let lastX = 0;
    let lastT = 0;
    let prev = 0;
    let drawn = 0;
    let raf = 0;
    let travel = 0; // px dragged; a real spin, not a click, retires the hint

    const tick = (now: number) => {
      const dt = Math.min(now - prev, 64);
      prev = now;
      if (!dragging) {
        velocity = idle + (velocity - idle) * FRICTION ** dt;
        angle += velocity * dt;
      }
      // Drags and flings redraw every frame; the idle turn keeps its step.
      const free = !dragging && Math.abs(velocity - idle) < 1e-5;
      if (!free || now - drawn >= TICK_MS) {
        drawn = now;
        setCenter(angle);
      }
      raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      if (entry.isIntersecting) {
        prev = performance.now();
        raf = requestAnimationFrame(tick);
      }
    });
    io.observe(el);

    const down = (e: PointerEvent) => {
      dragging = true;
      velocity = 0;
      lastX = e.clientX;
      lastT = e.timeStamp;
      el.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      // Dragging across the whole box turns the globe half way round; the
      // surface follows the pointer.
      const d = (-(e.clientX - lastX) * Math.PI) / el.clientWidth;
      const dt = Math.max(e.timeStamp - lastT, 1);
      angle += d;
      velocity = 0.7 * (d / dt) + 0.3 * velocity;
      travel += Math.abs(e.clientX - lastX);
      if (travel > 12 && !hasSpun()) markSpun();
      lastX = e.clientX;
      lastT = e.timeStamp;
    };
    const up = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      // A pause before letting go means no fling.
      const held = e.timeStamp - lastT > 80;
      velocity =
        idle === 0 || held
          ? idle
          : Math.max(-MAX_FLING, Math.min(MAX_FLING, velocity));
      if (Math.abs(velocity) >= WHEE) setWhee((n) => n + 1);
    };

    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
    };
  }, []);

  const { land, sea, pin } = frame(center, dark);

  return (
    <div
      ref={box}
      role="img"
      aria-label={`ASCII globe turning slowly, ${HOME.name} marked; drag to spin`}
      className="@container relative flex aspect-[3/2] w-full max-w-[480px] items-center justify-center cursor-grab touch-pan-y overflow-hidden select-none active:cursor-grabbing"
    >
      <div aria-hidden className="grid">
        <pre className={`${layer} text-tab-off`}>{sea}</pre>
        <pre className={`${layer} text-ink`}>{land}</pre>
        <pre className={`${layer} font-bold text-pin [text-shadow:0_0_0.8cqw_var(--pin)] motion-safe:animate-pulse`}>
          {pin}
        </pre>
      </div>
      {whee > 0 && (
        <p
          key={whee}
          aria-hidden
          className="font-display pointer-events-none absolute top-[6%] text-[26px] tracking-normal text-pin [text-shadow:0_0_14px_var(--pin)] animate-whee"
        >
          WHEEE!
        </p>
      )}
      <p
        aria-hidden
        className={`pointer-events-none absolute bottom-[3%] text-[10px] tracking-[0.5px] text-muted transition-opacity ${
          spun ? "opacity-0 duration-300" : "opacity-100 delay-1000 duration-700"
        }`}
      >
        <span className="inline-block motion-safe:animate-nudge">{hint}</span>
      </p>
    </div>
  );
}
