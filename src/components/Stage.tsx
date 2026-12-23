"use client";

import { useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AsciiGlobe } from "@/components/AsciiGlobe";
import { SpinHint, Whee } from "@/components/SpinHint";
import type { RoomThing } from "@/data/room";
import type { Desk } from "@/lib/desk/scene";
import { markSpun } from "@/lib/spun";
import { getStation, onHint, onStation, type Station } from "@/lib/station";
import { setTheme } from "@/lib/theme";
import { useTheme } from "@/lib/useTheme";

export type StageObject = { href: string; name: string };

/**
 * The 3D desk beside every page (above it on phones, where scrolling shrinks it to a strip). It lives in the root
 * layout, so it survives navigation: pages only say where they are (see
 * `src/lib/station.ts`) and the camera flies there.
 *
 * Three.js is heavy, so the server renders the plain `AsciiGlobe` and the desk
 * is fetched once the page is idle. Without WebGL, with data saver on, or if
 * the GPU context is lost, the globe simply stays.
 */
export function Stage({
  objects,
  facts,
  label,
  hint,
}: {
  objects: Record<Station, StageObject>;
  /** A line about each personal thing in the room. */
  facts: Record<RoomThing, string>;
  label: string;
  hint: string;
}) {
  const [desk, setDesk] = useState<Desk | null>(null);
  const [hover, setHover] = useState<Station | RoomThing | null>(null);
  // Kept after the mouse leaves, so the label does not blank while fading.
  const [named, setNamed] = useState<Station | RoomThing>("home");
  const [atHome, setAtHome] = useState(true);
  const [strip, setStrip] = useState(false);
  const [whee, setWhee] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const theme = useTheme();

  useEffect(() => {
    const net = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (net?.saveData) return;
    let gone = false;
    const load = async () => {
      try {
        const { createDesk } = await import("@/lib/desk/scene");
        if (gone) return;
        const next = await createDesk({ onLost: () => setDesk(null) });
        if (!gone) setDesk(next);
      } catch {
        // no WebGL, or the chunk failed to load: the ASCII globe stays
      }
    };
    if (typeof requestIdleCallback === "function") {
      const id = requestIdleCallback(load, { timeout: 3000 });
      return () => {
        gone = true;
        cancelIdleCallback(id);
      };
    }
    const id = setTimeout(load, 600);
    return () => {
      gone = true;
      clearTimeout(id);
    };
  }, []);

  useLayoutEffect(() => {
    if (desk && theme) desk.setTheme(theme);
  }, [desk, theme]);

  useEffect(() => {
    const go = (station: Station) => {
      setAtHome(station === "home");
      setHover(null);
      desk?.go(station);
    };
    go(getStation());
    const offs = [onStation(go), onHint((s) => desk?.hop(s))];
    return () => offs.forEach((off) => off());
  }, [desk]);

  useLayoutEffect(() => {
    if (!desk || !box.current) return;
    return desk.mount(box.current, {
      onSpin: markSpun,
      onWhee: () => setWhee((n) => n + 1),
      onStrip: setStrip,
      onTheme: setTheme,
      onOpen: (station) => router.push(objects[station].href),
      onHover: (target) => {
        setHover(target);
        if (target) setNamed(target);
      },
    });
  }, [desk, router, objects]);

  return (
    <aside className="sticky top-[min(0px,calc(var(--spacing-strip)-36svh))] z-20 flex h-[36svh] items-center justify-center overflow-hidden border-b border-ink bg-thumb select-none [view-transition-name:stage] lg:fixed lg:top-0 lg:bottom-0 lg:right-0 lg:h-auto lg:w-1/2 lg:border-b-0 lg:border-l">
      {desk ? (
        <>
          <div
            ref={box}
            role="img"
            aria-label={label}
            className="absolute inset-0 animate-appear cursor-grab touch-pan-y data-[cursor=grabbing]:cursor-grabbing data-[cursor=pointer]:cursor-pointer"
          />
          <Whee count={whee} />
          <p
            aria-hidden
            className={`pointer-events-none absolute bottom-3 lg:bottom-6 max-w-[min(90%,380px)] border border-ink bg-paper px-3 py-2 text-center font-mono text-[13px] leading-[1.5] tracking-[0.5px] transition-[opacity,translate] duration-200 ${
              hover ? "" : "translate-y-1 opacity-0"
            }`}
          >
            {named in facts ? facts[named as RoomThing] : `${objects[named as Station].name} →`}
          </p>
          {atHome && !hover && !strip && <SpinHint>{hint}</SpinHint>}
        </>
      ) : (
        <AsciiGlobe />
      )}
    </aside>
  );
}
