import { EARTH_MASK, HOME } from "@/data/earth";

/*
 * The Earth as text: IBM Plex Mono characters on a COLS×ROWS grid, with
 * Almaty pinned. Every cell's position on the sphere is computed once; a frame
 * only shifts the longitude and looks the cell up in a 128×64 land mask.
 * Shared by the stage fallback (`AsciiGlobe`), the 3D computer and the Open Graph images.
 */

export const COLS = 80;
export const ROWS = 44;
/** Plex Mono advance is 0.6em; rows are drawn 1.1em apart. */
const CELL_W = 0.6;
const CELL_H = 1.1;
const TILT = (20 * Math.PI) / 180;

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

/** Whether there is land at a point given in degrees. */
export const isLand = (lat: number, lon: number) =>
  mask[
    Math.floor((0.5 - lat / 180) * EARTH_MASK.height) * EARTH_MASK.width +
      Math.floor((lon / 360 + 0.5) * EARTH_MASK.width)
  ] === 1;

type Cell = { i: number; lat: number; lon: number; light: number; rim: boolean };

function project(COLS: number, ROWS: number): Cell[] {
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
}

function normalize(x: number, y: number, z: number) {
  const n = Math.hypot(x, y, z);
  return [x / n, y / n, z / n] as const;
}

const rad = (deg: number) => (deg * Math.PI) / 180;
export const HOME_LON = rad(HOME.lon);

/**
 * A globe drawn on a `COLS`×`ROWS` grid. Returns its `frame()`:
 * two layers (land in ink, sea in grey) plus the pin, as fixed-size text.
 * `dark` flips the shading: on a dark page the dense characters read as light.
 */
export function makeGlobe(COLS: number, ROWS: number) {
  const cells = project(COLS, ROWS);

  return function frame(center: number, dark = false) {
    const blank = (" ".repeat(COLS) + "\n").repeat(ROWS).split("");
    const land = blank.slice();
    const sea = blank.slice();
    for (const { i, lat, lon, rim, ...cell } of cells) {
      const light = dark ? 1 - cell.light : cell.light;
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
}

/** The full-size globe of `AsciiGlobe` and the Open Graph images. */
export const frame = makeGlobe(COLS, ROWS);
