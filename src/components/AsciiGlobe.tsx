"use client";

import { useEffect, useRef, useState } from "react";
import { EARTH_MASK, HOME } from "@/data/earth";

/*
 * The Earth drawn in IBM Plex Mono characters, turning slowly with Almaty
 * pinned. Every cell's position on the sphere is computed once; a frame only
 * shifts the longitude and looks the cell up in a 128×64 land mask.
 *
 * The first frame (Kazakhstan facing the viewer) renders on the server, so the
 * page does not jump on hydration. It holds still with reduced motion and
 * pauses while off screen.
 */

const COLS = 80;
const ROWS = 44;
/** Plex Mono advance is 0.6em; rows are 1.1em apart (see the classes below). */
const CELL_W = 0.6;
const CELL_H = 1.1;
const TILT = (20 * Math.PI) / 180;
const TICK_MS = 80;
const STEP = (0.6 * Math.PI) / 180; // a full turn every ~48 s

// Ink-drawing shading on white: the shadow side gets the denser characters.
const LAND = "@%#*+"; // shadow → lit
const SEA = ":::...."; // shadow → lit

const mask = (() => {
  const raw = atob(EARTH_MASK.bits);
  const out = new Uint8Array(EARTH_MASK.width * EARTH_MASK.height);
  for (let i = 0; i < out.length; i++) {
    out[i] = (raw.charCodeAt(i >> 3) >> (7 - (i & 7))) & 1;
  }
  return out;
})();

type Cell = { i: number; lat: number; lon: number; light: number; rim: boolean };

const cells: Cell[] = (() => {
  const half = Math.min(COLS * CELL_W, ROWS * CELL_H) / 2;
  const radius = half * 0.97;
  const [lx, ly, lz] = normalize(-0.5, -0.55, 0.67);
  const list: Cell[] = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const x = ((c + 0.5) * CELL_W - (COLS * CELL_W) / 2) / radius;
      const y = ((r + 0.5) * CELL_H - (ROWS * CELL_H) / 2) / radius;
      const d = x * x + y * y;
      if (d > 1) continue;
      const z = Math.sqrt(1 - d);
      // tip the north pole towards the viewer
      const y2 = y * Math.cos(TILT) - z * Math.sin(TILT);
      const z2 = y * Math.sin(TILT) + z * Math.cos(TILT);
      list.push({
        i: r * (COLS + 1) + c,
        lat: Math.asin(-y2),
        lon: Math.atan2(x, z2),
        light: Math.max(0, x * lx + y * ly + z * lz),
        rim: d > 0.93,
      });
    }
  }
  return list;
})();

function normalize(x: number, y: number, z: number) {
  const n = Math.hypot(x, y, z);
  return [x / n, y / n, z / n] as const;
}

const rad = (deg: number) => (deg * Math.PI) / 180;
const HOME_LON = rad(HOME.lon);

/** Two layers (land in ink, sea in grey) plus the pin, as fixed-size text. */
function frame(center: number) {
  const blank = (" ".repeat(COLS) + "\n").repeat(ROWS).split("");
  const land = blank.slice();
  const sea = blank.slice();
  for (const { i, lat, lon, light, rim } of cells) {
    const u = ((((lon + center) / (2 * Math.PI) + 0.5) % 1) + 1) % 1;
    const v = 0.5 - lat / Math.PI;
    const mx = Math.min(EARTH_MASK.width - 1, Math.floor(u * EARTH_MASK.width));
    const my = Math.min(EARTH_MASK.height - 1, Math.floor(v * EARTH_MASK.height));
    if (mask[my * EARTH_MASK.width + mx]) {
      land[i] = LAND[Math.round(light * (LAND.length - 1))];
    } else {
      sea[i] = rim ? ":" : SEA[Math.round(light * (SEA.length - 1))];
    }
  }

  const pin = blank.slice();
  const lat = rad(HOME.lat);
  const lon = HOME_LON - center;
  const x = Math.cos(lat) * Math.sin(lon);
  const y = Math.sin(lat);
  const z = Math.cos(lat) * Math.cos(lon);
  // undo the tilt to get screen coordinates
  const sy = -(y * Math.cos(TILT) - z * Math.sin(TILT));
  const sz = y * Math.sin(TILT) + z * Math.cos(TILT);
  if (sz > 0.15) {
    const half = Math.min(COLS * CELL_W, ROWS * CELL_H) / 2;
    const radius = half * 0.97;
    const c = Math.floor((x * radius + (COLS * CELL_W) / 2) / CELL_W);
    const r = Math.floor((sy * radius + (ROWS * CELL_H) / 2) / CELL_H);
    const i = r * (COLS + 1) + c;
    if (c >= 1 && c < COLS - 1 && r >= 0 && r < ROWS) {
      for (const [k, ch] of [[i - 1, "("], [i, "●"], [i + 1, ")"]] as const) {
        pin[k] = ch;
        land[k] = " ";
        sea[k] = " ";
      }
    }
  }
  return { land: land.join(""), sea: sea.join(""), pin: pin.join("") };
}

const layer =
  "col-start-1 row-start-1 m-0 font-[inherit] text-[1.16cqw] leading-[1.276cqw] whitespace-pre";

export function AsciiGlobe() {
  const [center, setCenter] = useState(HOME_LON);
  const [time, setTime] = useState<string | null>(null);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const clock = () =>
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Almaty",
          hour: "2-digit",
          minute: "2-digit",
        }).format(new Date()),
      );
    clock();
    const clockId = setInterval(clock, 15_000);

    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !box.current) {
      return () => clearInterval(clockId);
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
      clearInterval(clockId);
    };
  }, []);

  const { land, sea, pin } = frame(center);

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
      <p
        aria-hidden
        className="absolute bottom-[3cqw] left-[4cqw] text-[10px] tracking-[0.5px] text-muted"
      >
        <span className="text-pin">●</span> {HOME.name} {HOME.lat}°N {HOME.lon}°E
      </p>
      {time && (
        <p
          aria-hidden
          className="absolute right-[4cqw] bottom-[3cqw] text-[10px] tracking-[0.5px] text-muted"
        >
          {time} UTC+5
        </p>
      )}
    </div>
  );
}
