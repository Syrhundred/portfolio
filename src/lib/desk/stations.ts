import { work } from "@/data/work";
import type { Station } from "@/lib/station";
import type { Theme } from "@/lib/theme";

type Pair = [atTop: string, scrolledDown: string];

/**
 * One entry per object. `at` is where it stands on the desk; the camera looks
 * at `look` (relative to it) from `az`/`el` (radians), far enough away to fit
 * `fit` (width, height). `color` fills the page behind it and may change as
 * the page is scrolled.
 */
export type StationSpec = {
  at: [x: number, z: number];
  turn?: number;
  look: [x: number, y: number, z: number];
  az: number;
  el: number;
  fit: [w: number, h: number];
  color: Record<Theme, Pair>;
};

const same = (light: string, dark: string): Record<Theme, Pair> => ({
  light: [light, light],
  dark: [dark, dark],
});

export const stations: Record<Station, StationSpec> = {
  home: {
    at: [0, 0],
    look: [0.45, 1.2, 0],
    az: 0.5,
    el: 0.36,
    fit: [8.3, 7.4],
    color: same("#e6f86b", "#23261a"),
  },
  "globerce-capital": {
    at: [4.3, -1.5],
    look: [0, 1.95, 0.4],
    az: -0.42,
    el: 0.16,
    fit: [3.5, 5.2],
    color: same("#d9524f", "#4a1d1c"),
  },
  "jaryq-lab": {
    at: [-5, -1.9],
    look: [0.5, 1.75, 0],
    az: 0.35,
    el: 0.14,
    fit: [4.2, 5.4],
    // The lamp lights the page: dusk at the top, full orange at the end.
    color: { light: ["#3b2a1c", "#ff9d24"], dark: ["#17110b", "#8a4a06"] },
  },
  mindwave: {
    at: [-11, 0.3],
    look: [0, 1.1, 0],
    az: -0.35,
    el: 0.42,
    fit: [5.3, 4.4],
    color: same("#b9b4f5", "#26243b"),
  },
  seruen: {
    at: [11, -0.4],
    look: [-0.15, 1.6, 0.3],
    az: 0.4,
    el: 0.16,
    fit: [4.9, 4.4],
    color: same("#a9a5ff", "#23214f"),
  },
  edukey: {
    at: [15.4, -0.4],
    look: [0, 1.75, 0],
    az: -0.3,
    el: 0.18,
    fit: [3.4, 4.6],
    color: same("#5cc4b6", "#0e3b39"),
  },
  ecosystem: {
    at: [20.4, -0.4],
    look: [0.05, 1.05, 0.2],
    az: 0.3,
    el: 0.3,
    fit: [4.9, 3.9],
    color: same("#7f93ff", "#1a2557"),
  },
  about: {
    at: [-16.6, -0.2],
    look: [0, 2.2, 0],
    az: 0.28,
    el: 0.08,
    fit: [3.6, 5.2],
    color: same("#f3c5b5", "#3a2721"),
  },
};

export const DESK = { from: -24, to: 24, depth: 9 };

/** The page each object opens. Paths are app-relative. */
export function stationPath(station: Station) {
  if (station === "home") return "/";
  if (station === "about") return "/about";
  if (work.some((w) => w.slug === station)) return `/work/${station}`;
  return `/projects#${station}`;
}
