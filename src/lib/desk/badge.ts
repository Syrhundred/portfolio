import { Group, TorusGeometry, Vector3 } from "three";
import { add, box, cylinder, display, rod, slab, type DeskObject, type Kit } from "@/lib/desk/kit";
import { flat } from "@/lib/desk/toon";

/** About: an ID badge on a lanyard. It swings when the desk is dragged. */
export function buildBadge(kit: Kit): DeskObject {
  const root = new Group();
  const lime = flat(kit.marker);
  add(root, cylinder(0.95, 1.02, 0.18, 40), kit.trim, 0, 0.09, -0.4);
  const top = new Vector3(0, 4.5, -0.4);
  rod(root, new Vector3(0, 0.15, -0.4), top, 0.07, kit.dark);
  rod(root, top, new Vector3(0, 4.5, 0.15), 0.07, kit.dark);
  add(root, cylinder(0.12, 0.12, 0.1, 18).rotateX(Math.PI / 2), kit.dark, 0, 4.5, 0.17);

  const swing = new Group();
  swing.position.set(0, 4.45, 0.05);
  root.add(swing);
  // Lanyard: two straps meeting at a metal ring
  for (const side of [-1, 1]) {
    const strap = add(swing, box(0.13, 1.25, 0.025, 0.01, 1), lime, side * 0.1, -0.62, 0);
    strap.rotation.z = side * -0.14;
    strap.position.z = side * 0.012;
  }
  add(swing, new TorusGeometry(0.09, 0.022, 8, 20), kit.trim, 0, -1.3, 0);
  add(swing, box(0.2, 0.16, 0.08, 0.03), kit.dark, 0, -1.42, 0);

  const card = new Group();
  card.position.set(0, -2.62, 0);
  swing.add(card);
  add(card, slab(1.68, 2.32, 0.06, 0.14), kit.key, 0, 0, 0);
  const face = display(1.58, 2.22, 640, (ctx, w, h) => {
    ctx.beginPath();
    ctx.roundRect(0, 0, w, h, 40);
    ctx.clip();
    ctx.fillStyle = "#fffdf8";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#17171a";
    ctx.fillRect(0, 0, w, 150);
    ctx.fillStyle = kit.marker;
    ctx.font = `800 52px ${kit.display}`;
    ctx.fillText("HELLO, I'M", 48, 96);
    // a portrait of sorts: the initials on the accent colour
    ctx.fillRect(48, 196, w - 96, 330);
    ctx.fillStyle = "#17171a";
    ctx.textAlign = "center";
    ctx.font = `800 190px ${kit.display}`;
    ctx.fillText("SM", w / 2, 428);
    ctx.textAlign = "left";
    ctx.font = `800 44px ${kit.display}`;
    ctx.fillText("Syrkhan", 48, 604);
    ctx.fillText("Madiyev", 48, 658);
    ctx.font = `29px ${kit.mono}`;
    ctx.fillText("FRONTEND DEVELOPER", 48, 716);
    ctx.fillText("ALMATY, KZ", 48, 756);
    for (let i = 0, x = 48; x < w - 60; i++) {
      const bar = 3 + ((i * 7) % 5) * 2;
      ctx.fillRect(x, 796, bar, 60);
      x += bar + 4 + ((i * 3) % 4);
    }
  });
  face.mesh.position.z = 0.0325;
  card.add(face.mesh);
  const back = display(1.58, 2.22, 320, (ctx, w, h) => {
    ctx.beginPath();
    ctx.roundRect(0, 0, w, h, 20);
    ctx.clip();
    ctx.fillStyle = kit.marker;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#17171a";
    ctx.font = `800 38px ${kit.display}`;
    ctx.fillText("Let's", 28, 200);
    ctx.fillText("work", 28, 246);
    ctx.fillText("together", 28, 292);
  });
  back.mesh.rotation.y = Math.PI;
  back.mesh.position.z = -0.0325;
  card.add(back.mesh);

  // A damped pendulum, plus a twist around the strap
  let a = 0;
  let va = 0;
  let twist = 0;
  let vt = 0;
  return {
    root,
    tap: () => {
      va += 1.6;
      vt += 5;
    },
    update(t) {
      if (t.still) return false;
      if (t.active) {
        va -= t.spin * t.dt * 1.4;
        vt -= t.spin * t.dt * 2;
      }
      va += (-16 * a - 0.9 * va) * t.dt;
      a += va * t.dt;
      vt += (-9 * twist - 1.1 * vt) * t.dt;
      twist += vt * t.dt;
      swing.rotation.z = a;
      card.rotation.y = twist;
      return Math.abs(a) + Math.abs(va) + Math.abs(twist) + Math.abs(vt) > 2e-3;
    },
  };
}
