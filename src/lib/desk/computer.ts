import {
  CanvasTexture,
  CatmullRomCurve3,
  CylinderGeometry,
  Group,
  Mesh,
  MeshBasicMaterial,
  PlaneGeometry,
  TubeGeometry,
  Vector3,
  type BufferGeometry,
  type ShaderMaterial,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { decal, stickers } from "@/lib/desk/decals";
import type { Kit } from "@/lib/desk/kit";
import { flat, part } from "@/lib/desk/toon";
import type { Theme } from "@/lib/theme";

/* The computer: the home page's object, in units of roughly 10 cm. +z faces the visitor. */

export type Key = { mesh: Mesh; rest: number; char: string; down: number; held: boolean };

/** KeyboardEvent.code, printed legend and width of each key, row by row. */
const ROWS: [code: string, legend: string, width?: number][][] = [
  [["Escape", "ESC", 1.25], ..."QWERTYUIOP".split("").map(letter), ["Backspace", "←", 1.5]],
  [["Tab", "", 1.6], ..."ASDFGHJKL".split("").map(letter), ["Enter", "↵", 2.15]],
  [["ShiftLeft", "", 2.1], ..."ZXCVBNM".split("").map(letter), ["Comma", ","], ["Period", "."], ["ShiftRight", "", 1.65]],
  [["ControlLeft", "", 1.6], ["MetaLeft", "⌘", 1.4], ["Space", "", 6.35], ["MetaRight", "⌘", 1.4], ["ArrowLeft", "◂"], ["ArrowRight", "▸"]],
];

function letter(l: string): [string, string] {
  return [`Key${l}`, l];
}

const PITCH = 0.272;
const GAP = 0.03;

export function buildComputer(kit: Kit, texture: CanvasTexture) {
  const root = new Group();
  const mats = kit;
  const { marker, mono, display } = kit;
  const accent = flat(marker);
  const pin = flat(kit.red);

  function add(
    geometry: BufferGeometry,
    material: ShaderMaterial,
    x: number,
    y: number,
    z: number,
    parent: Group | Mesh = root,
  ) {
    const mesh = part(geometry, material);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  }
  const box = (w: number, h: number, d: number, r: number, s = 4) =>
    new RoundedBoxGeometry(w, h, d, s, r);

  // Case: front shell, the tube's hump behind it, a foot below.
  const FRONT = 0.75; // z of the front face
  add(box(3.3, 3.05, 1.7, 0.2), mats.body, 0, 0, FRONT - 0.85);
  add(box(2.6, 2.3, 1.1, 0.25), mats.body, 0, 0.1, FRONT - 2.1);
  add(box(2.7, 0.26, 1.9, 0.08), mats.trim, 0, -1.6, FRONT - 1.05);

  // Bezel and the bulging glass
  add(box(2.84, 2.02, 0.12, 0.058), mats.trim, 0, 0.36, FRONT);
  const glass = new PlaneGeometry(2.58, 1.806, 20, 14);
  const pos = glass.getAttribute("position");
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i) / 1.29;
    const y = pos.getY(i) / 0.903;
    pos.setZ(i, 0.09 * (1 - (x * x) / 2 - (y * y) / 2));
  }
  const screen = new Mesh(glass, new MeshBasicMaterial({ map: texture, transparent: true }));
  screen.position.set(0, 0.36, FRONT + 0.068);
  root.add(screen);

  // Chin: disk slot, power light, theme knob between a sun and a moon
  add(box(1.0, 0.1, 0.05, 0.024, 2), mats.dark, -0.12, -0.98, FRONT);
  add(box(0.22, 0.08, 0.08, 0.02, 2), mats.trim, 0.2, -1.12, FRONT);
  const led = new CylinderGeometry(0.045, 0.045, 0.06, 16).rotateX(Math.PI / 2);
  add(led, pin, 0.62, -0.98, FRONT);
  const knob = new Group();
  knob.position.set(1.12, -1.04, FRONT);
  root.add(knob);
  const disc = add(
    new CylinderGeometry(0.17, 0.19, 0.2, 28).rotateX(Math.PI / 2), mats.dark, 0, 0, 0.09, knob,
  );
  const notch = new Mesh(new PlaneGeometry(0.045, 0.14), new MeshBasicMaterial({ color: marker }));
  notch.position.set(0, 0.075, 0.105);
  disc.add(notch);
  notch.raycast = () => {};
  const icons = decal(0.84, 0.3, (ctx, w, h) => {
    ctx.strokeStyle = ctx.fillStyle = "#8a8a8a";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(22, h / 2, 8, 0, 7);
    ctx.fill();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      ctx.beginPath();
      ctx.moveTo(22 + 13 * Math.cos(a), h / 2 + 13 * Math.sin(a));
      ctx.lineTo(22 + 19 * Math.cos(a), h / 2 + 19 * Math.sin(a));
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(w - 22, h / 2, 16, 0.6, 5.2);
    ctx.quadraticCurveTo(w - 34, h / 2 + 4, w - 22 + 13, h / 2 + 9);
    ctx.fill();
  });
  icons.position.set(1.12, -1.04, FRONT + 0.004);
  root.add(icons);

  // Vents on both sides of the hump and across the back
  const slot = box(0.03, 1.1, 0.06, 0.014, 2);
  for (let i = 0; i < 5; i++) {
    for (const side of [-1, 1]) add(slot, mats.dark, side * 1.3, 0.2, FRONT - 1.85 - i * 0.14);
  }
  const bar = box(1.5, 0.07, 0.04, 0.018, 2);
  for (let i = 0; i < 5; i++) add(bar, mats.dark, 0, 0.75 - i * 0.18, FRONT - 2.65);

  // Stickers: the stack
  const s = stickers(display);
  const front = (m: Mesh, x: number, y: number, tilt: number) => {
    m.position.set(x, y, FRONT + 0.006);
    m.rotation.z = tilt;
    root.add(m);
  };
  const right = (m: Mesh, z: number, y: number, tilt: number) => {
    m.position.set(1.656, y, z);
    m.rotation.set(0, Math.PI / 2, tilt, "YXZ");
    root.add(m);
  };
  front(s.typescript, -1.27, -1.08, 0.16);
  right(s.react, 0.2, 0.98, -0.2);
  right(s.rust, -0.42, 0.45, 0.15);
  right(s.next, 0.26, 0.02, 0.1);
  right(s.tauri, -0.3, -0.62, -0.12);

  // Keyboard, tipped towards the visitor
  const board = new Group();
  board.position.set(0, -1.6, FRONT + 1.35);
  board.rotation.x = 0.13;
  root.add(board);
  add(box(3.62, 0.24, 1.36, 0.09), mats.body, 0, 0, 0, board);

  const keys = new Map<string, Key>();
  const caps = new Map<number, BufferGeometry>();
  const inks: MeshBasicMaterial[] = [];
  ROWS.forEach((row, r) => {
    const units = row.reduce((n, [, , w = 1]) => n + w, 0);
    let x = (-units * PITCH) / 2;
    for (const [code, legend, w = 1] of row) {
      let cap = caps.get(w);
      if (!cap) {
        cap = keycap(w * PITCH - GAP, PITCH - GAP);
        caps.set(w, cap);
      }
      const material = code === "Enter" ? accent : code === "Escape" ? pin : mats.key;
      const mesh = add(cap, material, x + (w * PITCH) / 2, 0.19, (r - 1.5) * (PITCH + 0.01), board);
      x += w * PITCH;
      if (legend) {
        const print = decal(0.2, 0.2, (ctx) => {
          ctx.fillStyle = "#fff";
          ctx.font = `${legend.length > 1 ? 80 : 150}px ${mono}`;
          ctx.fillText(legend, 100, 108);
        });
        // White print, tinted by the material: dark ink on light keys.
        const ink = print.material as MeshBasicMaterial;
        ink.userData.fixed = code === "Enter" ? "#111111" : code === "Escape" ? "#ffffff" : null;
        inks.push(ink);
        print.rotation.x = -Math.PI / 2;
        print.position.y = 0.083;
        mesh.add(print);
      }
      const char = code === "Space" ? " " : legend.length === 1 && /[A-Z,.]/.test(legend) ? legend : "";
      const key: Key = {
        mesh,
        rest: mesh.position.y,
        char: char || (code === "Enter" || code === "Backspace" || code === "Escape" ? code : ""),
        down: 0,
        held: false,
      };
      mesh.userData.key = key;
      keys.set(code, key);
    }
  });

  // Cable from the keyboard round to the case
  const cable = new CatmullRomCurve3([
    new Vector3(-1.45, -1.55, FRONT + 0.75),
    new Vector3(-1.6, -1.66, FRONT + 0.4),
    new Vector3(-2.15, -1.68, FRONT + 0.25),
    new Vector3(-2.2, -1.66, FRONT - 0.55),
    new Vector3(-1.9, -1.45, FRONT - 0.95),
    new Vector3(-1.6, -1.2, FRONT - 0.95),
  ]);
  root.add(part(new TubeGeometry(cable, 48, 0.045, 8), pin));

  // Built around the middle of the case; stand it on the desk.
  root.position.set(0, 1.73, -0.45);

  return {
    root,
    keys,
    knob,
    setTheme(theme: Theme) {
      for (const ink of inks) {
        ink.color.set(ink.userData.fixed ?? (theme === "dark" ? "#f4f2ee" : "#111111"));
      }
    },
  };
}

/** A keycap: a rounded box, narrower at the top. */
function keycap(w: number, d: number) {
  const h = 0.16;
  const g = new RoundedBoxGeometry(w, h, d, 2, 0.035);
  const p = g.getAttribute("position");
  for (let i = 0; i < p.count; i++) {
    const inset = 0.03 * (p.getY(i) / h + 0.5);
    p.setX(i, p.getX(i) - Math.sign(p.getX(i)) * inset);
    p.setZ(i, p.getZ(i) - Math.sign(p.getZ(i)) * inset);
  }
  return g;
}
