import {
  CanvasTexture,
  CylinderGeometry,
  ExtrudeGeometry,
  Group,
  Mesh,
  MeshBasicMaterial,
  PlaneGeometry,
  Quaternion,
  Shape,
  SRGBColorSpace,
  Vector3,
  type BufferGeometry,
  type Object3D,
  type ShaderMaterial,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { flat, outline, part } from "@/lib/desk/toon";
import type { Theme } from "@/lib/theme";

const PALETTE = {
  light: { body: "#fffdf8", trim: "#dfdbd1", key: "#ffffff", dark: "#33333a", line: "#111111" },
  dark: { body: "#55555b", trim: "#404046", key: "#73737a", dark: "#1c1c1f", line: "#050505" },
} as const;
const THEMED = ["body", "trim", "key", "dark"] as const;

/** What the scene tells an object every frame. */
export type Tick = {
  /** Seconds since the last frame, and page time in ms. */
  dt: number;
  now: number;
  /** The camera is at this object. */
  active: boolean;
  /** How far the page is scrolled, 0…1. */
  progress: number;
  /** Reduced motion: jump to end states, no loops. */
  still: boolean;
  /** Speed of the visitor's drag, rad/s. */
  spin: number;
};

export type DeskObject = {
  root: Group;
  /** Returns true while something moved and the scene must redraw. */
  update?: (t: Tick) => boolean;
  /** A click while the camera is already here. */
  tap?: (hit: Object3D) => void;
  setTheme?: (theme: Theme) => void;
};

/** Shared materials and fonts, plus shortcuts for building parts. */
export function createKit(mono: string, display: string) {
  const css = getComputedStyle(document.documentElement);
  const mats = Object.fromEntries(THEMED.map((n) => [n, flat("#fff")])) as Record<
    (typeof THEMED)[number],
    ShaderMaterial
  >;
  return {
    ...mats,
    mono,
    display,
    marker: css.getPropertyValue("--marker").trim(),
    red: css.getPropertyValue("--pin").trim(),
    setTheme(theme: Theme) {
      const p = PALETTE[theme];
      for (const n of THEMED) mats[n].uniforms.color.value.set(p[n]);
      outline.uniforms.color.value.set(p.line);
    },
  };
}
export type Kit = ReturnType<typeof createKit>;

export const box = (w: number, h: number, d: number, r = 0.05, s = 3) =>
  new RoundedBoxGeometry(w, h, d, s, r);

/** Extrudes an outline by `depth`, centred on z, with a soft bevel. */
export function extrude(shape: Shape, depth: number, bevel: number, curve = 10) {
  const g = new ExtrudeGeometry(shape, {
    depth: depth - bevel * 2,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelOffset: -bevel,
    bevelSegments: 2,
    curveSegments: curve,
  });
  return g.translate(0, 0, -(depth - bevel * 2) / 2);
}

/** A flat device or card: round corners `r` seen from the front. */
export function slab(w: number, h: number, d: number, r: number) {
  const x = w / 2;
  const y = h / 2;
  const s = new Shape();
  s.moveTo(-x + r, -y);
  s.lineTo(x - r, -y).quadraticCurveTo(x, -y, x, -y + r);
  s.lineTo(x, y - r).quadraticCurveTo(x, y, x - r, y);
  s.lineTo(-x + r, y).quadraticCurveTo(-x, y, -x, y - r);
  s.lineTo(-x, -y + r).quadraticCurveTo(-x, -y, -x + r, -y);
  return extrude(s, d, Math.min(d * 0.2, 0.03));
}

export const cylinder = (top: number, bottom: number, h: number, s = 28) =>
  new CylinderGeometry(top, bottom, h, s);

export function add(
  parent: Object3D,
  geometry: BufferGeometry,
  material: ShaderMaterial,
  x: number,
  y: number,
  z: number,
) {
  const mesh = part(geometry, material);
  mesh.position.set(x, y, z);
  parent.add(mesh);
  return mesh;
}

/** A rod between two points. */
export function rod(parent: Object3D, a: Vector3, b: Vector3, r: number, material: ShaderMaterial) {
  const d = b.clone().sub(a);
  const mid = a.clone().addScaledVector(d, 0.5);
  const mesh = add(parent, cylinder(r, r, d.length(), 14), material, mid.x, mid.y, mid.z);
  mesh.quaternion.copy(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), d.normalize()));
  return mesh;
}

/** A lit display: a plane whose picture is repainted with canvas 2D. */
export function display(
  w: number,
  h: number,
  px: number,
  paint: (ctx: CanvasRenderingContext2D, w: number, h: number) => void,
) {
  const canvas = document.createElement("canvas");
  canvas.width = px;
  canvas.height = Math.round((px * h) / w);
  const ctx = canvas.getContext("2d")!;
  const map = new CanvasTexture(canvas);
  map.colorSpace = SRGBColorSpace;
  map.anisotropy = 8;
  const mesh = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ map, transparent: true }));
  const draw = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save(); // painters may clip
    paint(ctx, canvas.width, canvas.height);
    ctx.restore();
    map.needsUpdate = true;
  };
  draw();
  return { mesh, draw };
}

/** Frame-rate independent approach; lands exactly once close. */
export function approach(from: number, to: number, rate: number, t: Pick<Tick, "dt" | "still">) {
  if (t.still || Math.abs(to - from) < 1e-3) return to;
  return to + (from - to) * Math.exp(-rate * t.dt);
}
