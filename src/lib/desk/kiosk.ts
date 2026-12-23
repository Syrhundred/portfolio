import { CylinderGeometry, Group } from "three";
import { decal } from "@/lib/desk/decals";
import { add, approach, box, cylinder, display, slab, type DeskObject, type Kit } from "@/lib/desk/kit";
import { flat } from "@/lib/desk/toon";

const STEPS = ["OTP", "FACE CHECK", "DOCUMENT", "DESIGN", "PRINTING"];
const IDLE = 0.42; // away from the page a card peeks out of the slot
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const span = (p: number, a: number, b: number) => Math.min(1, Math.max(0, (p - a) / (b - a)));
const smooth = (t: number) => t * t * (3 - 2 * t);

/** Globerce: a CardKiosk that issues a card as its case study is scrolled. */
export function buildKiosk(kit: Kit): DeskObject {
  const root = new Group();
  const accent = flat("#be4443");

  add(root, box(2.1, 0.24, 1.6, 0.08), kit.trim, 0, 0.12, 0);
  add(root, box(1.8, 3.7, 1.15, 0.16), kit.body, 0, 2.05, 0);
  add(root, box(1.96, 0.5, 1.31, 0.1), kit.dark, 0, 3.8, 0);
  const FRONT = 0.575;

  const sign = decal(1.4, 0.2, (ctx, w, h) => {
    ctx.fillStyle = kit.marker;
    ctx.font = `800 22px ${kit.display}`;
    ctx.fillText("CARDKIOSK", w / 2, h / 2 + 1);
  });
  sign.position.set(0, 3.8, 0.66);
  root.add(sign);

  // Camera for the liveness check
  const eye = new CylinderGeometry(0.075, 0.075, 0.06, 20).rotateX(Math.PI / 2);
  add(root, eye, kit.dark, 0, 3.4, FRONT);

  add(root, box(1.46, 1.36, 0.1, 0.045), kit.dark, 0, 2.58, FRONT);
  let p = IDLE;
  const screen = display(1.32, 1.22, 520, (ctx, w, h) => {
    ctx.fillStyle = "#14160f";
    ctx.beginPath();
    ctx.roundRect(0, 0, w, h, 22);
    ctx.fill();
    ctx.textBaseline = "middle";
    ctx.font = `38px ${kit.mono}`;
    const at = p >= 0.98 ? STEPS.length : Math.floor(span(p, 0, 0.62) * STEPS.length);
    STEPS.forEach((step, i) => {
      const y = 62 + i * 66;
      ctx.globalAlpha = i <= at ? 1 : 0.35;
      ctx.fillStyle = i === at ? kit.marker : "#f4f2ee";
      ctx.fillText(i < at ? "✓" : i === at ? ">" : "·", 38, y);
      ctx.fillText(step, 84, y);
    });
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#3a3d30";
    ctx.fillRect(38, h - 86, w - 76, 12);
    ctx.fillStyle = kit.marker;
    ctx.fillRect(38, h - 86, (w - 76) * p, 12);
    ctx.font = `26px ${kit.mono}`;
    ctx.fillText(p >= 0.98 ? "TAKE YOUR CARD" : `${Math.round(p * 100)}%`, 38, h - 42);
  });
  screen.mesh.position.set(0, 2.58, FRONT + 0.055);
  root.add(screen.mesh);

  // Slot and its lip
  add(root, box(1.24, 0.3, 0.14, 0.05), kit.trim, 0, 1.55, FRONT + 0.02);
  add(root, box(1.04, 0.07, 0.06, 0.02), kit.dark, 0, 1.55, FRONT + 0.075);
  const led = add(root, cylinder(0.035, 0.035, 0.04, 14).rotateX(Math.PI / 2), flat(kit.marker), 0.74, 1.55, FRONT + 0.01);

  // Keypad and document scanner
  for (let i = 0; i < 12; i++) {
    add(root, box(0.13, 0.1, 0.06, 0.02, 2), i === 11 ? accent : kit.key, -0.62 + (i % 3) * 0.17, 1.16 - Math.floor(i / 3) * 0.14, FRONT + 0.01);
  }
  add(root, box(0.82, 0.52, 0.06, 0.03), kit.dark, 0.36, 0.95, FRONT);

  const scan = decal(0.72, 0.42, (ctx, w, h) => {
    ctx.strokeStyle = kit.marker;
    ctx.lineWidth = 5;
    for (const [x, y] of [[0, 0], [1, 0], [0, 1], [1, 1]]) {
      const cx = 14 + x * (w - 28);
      const cy = 12 + y * (h - 24);
      ctx.beginPath();
      ctx.moveTo(cx + (x ? -20 : 20), cy);
      ctx.lineTo(cx, cy);
      ctx.lineTo(cx, cy + (y ? -20 : 20));
      ctx.stroke();
    }
    ctx.fillStyle = kit.marker;
    ctx.font = `24px ${kit.mono}`;
    ctx.fillText("SCAN ID", w / 2, h / 2 + 2);
  });
  scan.position.set(0.36, 0.95, FRONT + 0.032);
  root.add(scan);

  // The card: 86 × 54 mm, printed with the name on it
  const card = new Group();
  add(card, slab(0.93, 0.59, 0.026, 0.05), accent, 0, 0, 0);
  const face = display(0.9, 0.56, 720, (ctx, w, h) => {
    ctx.beginPath();
    ctx.roundRect(0, 0, w, h, 34);
    ctx.clip();
    ctx.fillStyle = "#17171a";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#be4443";
    ctx.beginPath();
    ctx.arc(w * 0.92, h * 0.98, h * 0.72, 0, 7);
    ctx.fill();
    ctx.fillStyle = kit.marker;
    ctx.beginPath();
    ctx.arc(w * 0.98, h * 1.06, h * 0.42, 0, 7);
    ctx.fill();
    ctx.fillStyle = "#e3c878";
    ctx.beginPath();
    ctx.roundRect(52, 150, 96, 74, 14);
    ctx.fill();
    ctx.strokeStyle = "#8a7433";
    ctx.lineWidth = 3;
    ctx.strokeRect(84, 150, 32, 74);
    ctx.fillStyle = "#fff";
    ctx.font = `800 34px ${kit.display}`;
    ctx.fillText("PORTFOLIO", 52, 82);
    ctx.font = `44px ${kit.mono}`;
    ctx.fillText("•••• •••• •••• 2026", 52, 300);
    ctx.font = `32px ${kit.mono}`;
    ctx.fillText("SYRKHAN MADIYEV", 52, 394);
  });
  face.mesh.position.z = 0.0145;
  card.add(face.mesh);
  root.add(card);

  function pose(sway: number) {
    const out = span(p, 0.12, 0.62);
    const lift = smooth(span(p, 0.62, 1));
    // The printer feeds in small steps while the card is in the slot.
    const feed = lift > 0 ? 1 : (Math.floor(out * 14) + smooth((out * 14) % 1)) / 14;
    card.visible = p > 0.1;
    card.position.set(lerp(0, 0.1, lift), lerp(1.55, 1.42, lift), FRONT + lerp(lerp(-0.32, 0.3, feed), 1.05, lift));
    card.rotation.set(lerp(-Math.PI / 2, -0.06, lift), sway * lift, lerp(0, 0.07, lift));
    card.scale.setScalar(lerp(1, 1.75, lift));
  }
  pose(0);

  let shown = -1;
  let replay = false;
  return {
    root,
    tap: () => {
      replay = true;
    },
    update({ active, progress, now, still, dt }) {
      if (replay) p = 0;
      replay = false;
      const before = p;
      p = approach(p, active ? progress : IDLE, 3.2, { dt, still });
      const floating = active && p > 0.62;
      pose(floating && !still ? Math.sin(now / 900) * 0.22 : 0);
      led.visible = still || p < 0.12 || p > 0.62 || now % 400 < 200;
      const step = Math.round(p * 100);
      if (step !== shown) {
        shown = step;
        screen.draw();
      }
      return p !== before || (floating && !still);
    },
  };
}
