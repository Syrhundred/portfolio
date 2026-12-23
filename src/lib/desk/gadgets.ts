import { Group, Shape, TorusGeometry } from "three";
import { decal } from "@/lib/desk/decals";
import { add, approach, box, cylinder, display, extrude, slab, type DeskObject, type Kit } from "@/lib/desk/kit";
import { flat } from "@/lib/desk/toon";

/* The three personal projects. */

/** A sneaker's parts, drawn from the side (toe towards +x) and extruded. */
function sneaker() {
  const sole = new Shape();
  sole.moveTo(-0.52, 0.02);
  sole.lineTo(0.46, 0.02).quadraticCurveTo(0.62, 0.04, 0.6, 0.14);
  sole.lineTo(0.56, 0.17).lineTo(-0.53, 0.19).quadraticCurveTo(-0.58, 0.1, -0.52, 0.02);
  const upper = new Shape();
  upper.moveTo(-0.5, 0.17).quadraticCurveTo(-0.55, 0.4, -0.47, 0.62);
  upper.quadraticCurveTo(-0.3, 0.52, -0.1, 0.58);
  upper.lineTo(0.2, 0.38).quadraticCurveTo(0.5, 0.34, 0.54, 0.16).lineTo(-0.5, 0.17);
  const toe = new Shape();
  toe.moveTo(0.3, 0.12).quadraticCurveTo(0.3, 0.32, 0.35, 0.41);
  toe.quadraticCurveTo(0.6, 0.37, 0.6, 0.12).lineTo(0.3, 0.12);
  return {
    sole: extrude(sole, 0.44, 0.03),
    upper: extrude(upper, 0.38, 0.05),
    toe: extrude(toe, 0.43, 0.05),
  };
}

/** Seruen: a phone counting steps, and the sneakers taking them. */
export function buildPhone(kit: Kit): DeskObject {
  const root = new Group();
  const blue = flat("#4742cf");
  const lime = flat("#d9f36a");
  const phone = new Group();
  phone.position.set(-0.1, 1.45, -0.35);
  phone.rotation.x = -0.14;
  root.add(phone);
  add(phone, slab(1.36, 2.7, 0.17, 0.2), blue, 0, 0, 0);
  add(phone, box(0.03, 0.34, 0.07, 0.012, 1), blue, 0.685, 0.5, 0);
  add(root, box(1.0, 0.22, 0.8, 0.09), kit.trim, -0.1, 0.11, -0.35);

  let steps = 4376;
  const screen = display(1.22, 2.54, 420, (ctx, w, h) => {
    ctx.beginPath();
    ctx.roundRect(0, 0, w, h, 56);
    ctx.clip();
    ctx.fillStyle = "#d9f36a";
    ctx.fillRect(0, 0, w, h);
    ctx.textAlign = "center";
    ctx.fillStyle = "#4742cf";
    ctx.font = `800 44px ${kit.display}`;
    ctx.fillText("seruen", w / 2, 130);
    ctx.lineWidth = 30;
    ctx.lineCap = "round";
    ctx.strokeStyle = "rgba(71,66,207,0.16)";
    ctx.beginPath();
    ctx.arc(w / 2, 390, 146, 0, 7);
    ctx.stroke();
    ctx.strokeStyle = "#4742cf";
    ctx.beginPath();
    ctx.arc(w / 2, 390, 146, -Math.PI / 2, -Math.PI / 2 + (steps / 10000) * Math.PI * 2);
    ctx.stroke();
    ctx.font = `800 58px ${kit.display}`;
    ctx.fillText(String(Math.round(steps)), w / 2, 410);
    ctx.font = `28px ${kit.mono}`;
    ctx.fillText("/ 10 000", w / 2, 610);
    // the circle: five friends
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.arc(74 + i * 68, 740, 26, 0, 7);
      ctx.globalAlpha = i < Math.ceil(steps / 2000) ? 1 : 0.2;
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.textAlign = "left";
  });
  screen.mesh.position.z = 0.088;
  phone.add(screen.mesh);

  const { sole, upper, toe } = sneaker();
  const shoes = [-1, 1].map((side) => {
    const shoe = new Group();
    shoe.position.set(0.98 - side * 0.3, 0, 0.75 + side * 0.36);
    shoe.rotation.y = -0.3;
    add(shoe, sole, kit.key, 0, 0, 0);
    add(shoe, upper, blue, 0, 0, 0);
    add(shoe, toe, kit.key, 0, 0, 0);
    // side stripe and laces
    for (const face of [-1, 1]) {
      for (const x of [-0.2, -0.04]) {
        const stripe = add(shoe, box(0.08, 0.24, 0.03, 0.008, 1), lime, x, 0.33, face * 0.19);
        stripe.rotation.z = -0.5;
      }
    }
    for (let i = 0; i < 3; i++) {
      const lace = add(shoe, box(0.035, 0.03, 0.24, 0.012, 1), lime, -0.03 + i * 0.09, 0.545 - i * 0.06, 0);
      lace.rotation.z = -0.55;
    }
    root.add(shoe);
    return shoe;
  });

  let drawn = 0;
  return {
    root,
    tap: () => {
      steps = 0;
    },
    update(t) {
      if (!t.active) return false;
      const before = steps;
      steps = t.still ? 4376 : Math.min(4376, steps + t.dt * 900);
      if (steps !== before && (t.now - drawn > 60 || steps === 4376)) {
        drawn = t.now;
        screen.draw();
      }
      const walking = steps < 4376;
      shoes.forEach((shoe, i) => {
        const lift = walking ? Math.max(0, Math.sin(t.now / 130 + i * Math.PI)) : 0;
        shoe.position.y = approach(shoe.position.y, lift * 0.3, 18, t);
        shoe.rotation.z = shoe.position.y * 0.9;
      });
      return walking || steps !== before || shoes.some((s) => s.position.y > 0);
    },
  };
}

/** EduKey: a key in a graduation cap that unlocks its block. */
export function buildKey(kit: Kit): DeskObject {
  const root = new Group();
  const teal = flat("#11928d");
  add(root, box(1.7, 0.72, 1.3, 0.12), kit.body, 0, 0.36, 0);
  add(root, cylinder(0.3, 0.34, 0.08), kit.dark, 0, 0.75, 0);
  // One light per exam subject
  const lights = Array.from({ length: 5 }, (_, i) => {
    const light = flat("#e5484d");
    add(root, cylinder(0.075, 0.075, 0.06, 18).rotateX(Math.PI / 2), light, (i - 2) * 0.27, 0.36, 0.65);
    return light;
  });

  const key = new Group();
  root.add(key);
  add(key, cylinder(0.12, 0.12, 1.5, 20), teal, 0, 1.3, 0);
  add(key, box(0.34, 0.15, 0.13, 0.04), teal, 0.22, 1.12, 0);
  add(key, box(0.26, 0.15, 0.13, 0.04), teal, 0.18, 1.38, 0);
  add(key, cylinder(0.2, 0.2, 0.12), teal, 0, 1.86, 0);
  add(key, new TorusGeometry(0.44, 0.13, 14, 40), teal, 0, 2.42, 0);

  const cap = new Group();
  cap.position.set(0, 2.98, 0);
  cap.rotation.set(0.1, 0.5, -0.12);
  key.add(cap);
  add(cap, cylinder(0.36, 0.42, 0.26), kit.dark, 0, 0, 0);
  add(cap, box(1.24, 0.07, 1.24, 0.03), kit.dark, 0, 0.16, 0);
  const gold = flat("#ffc131");
  add(cap, cylinder(0.05, 0.05, 0.06, 14), gold, 0, 0.22, 0);
  add(cap, box(0.03, 0.03, 0.62, 0.012, 1), gold, 0, 0.21, 0.31);
  add(cap, box(0.06, 0.4, 0.06, 0.025, 2), gold, 0, 0.02, 0.63);

  let turn = 0;
  let flips = 0;
  return {
    root,
    tap: () => {
      flips += 4; // one full turn
    },
    update(t) {
      const before = turn;
      turn = approach(turn, (t.active ? 1 : 0) + flips, 2.6, t);
      // ends facing the camera
      key.rotation.y = -0.3 + ((turn - 1) * Math.PI) / 2;
      const open = t.active ? turn % 4 : 0;
      lights.forEach((light, i) => {
        light.uniforms.color.value.set(open > 0.35 + i * 0.14 ? "#7ddc6b" : "#e5484d");
      });
      return turn !== before;
    },
  };
}

/** Ecosystem: a file flies from the laptop to the phone and back. */
export function buildLaptop(kit: Kit): DeskObject {
  const root = new Group();
  const blue = flat("#3a54e8");
  const lime = flat(kit.marker);
  add(root, box(2.7, 0.14, 1.8, 0.06), kit.body, -0.5, 0.1, 0.2);
  add(root, box(2.36, 0.03, 0.88, 0.012, 1), kit.dark, -0.5, 0.175, 0);
  const keys = decal(2.24, 0.78, (ctx, w, h) => {
    ctx.fillStyle = "#8b8b93";
    const row = h / 5;
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 14; c++) {
        if (r === 4 && c > 4 && c < 9) continue;
        ctx.fillRect(c * (w / 14) + 1, r * row + 1, w / 14 - 2.4, row - 2.4);
      }
    }
    ctx.fillRect(5 * (w / 14) + 1, 4 * row + 1, (4 * w) / 14 - 2.4, row - 2.4);
  });
  keys.rotation.x = -Math.PI / 2;
  keys.position.set(-0.5, 0.192, 0);
  root.add(keys);
  add(root, box(0.8, 0.02, 0.5, 0.008, 1), kit.trim, -0.5, 0.175, 0.75);
  const lid = new Group();
  lid.position.set(-0.5, 0.17, -0.7);
  lid.rotation.x = -0.28;
  root.add(lid);
  add(lid, slab(2.7, 1.75, 0.1, 0.12), kit.body, 0, 0.87, 0);

  const paint = (label: string, px: number) => (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    ctx.beginPath();
    ctx.roundRect(0, 0, w, h, 32);
    ctx.clip();
    ctx.fillStyle = "#2a3fd0";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#fff";
    ctx.font = `${px}px ${kit.mono}`;
    ctx.fillText(label, w * 0.08, h * 0.14 + px / 2);
    // a pane of synced files, the same on both screens
    const cols = w > h ? 4 : 2;
    const size = (w * 0.84 - (cols - 1) * w * 0.04) / cols;
    for (let i = 0; i < cols * 2; i++) {
      const x = w * 0.08 + (i % cols) * (size + w * 0.04);
      const y = h * 0.34 + Math.floor(i / cols) * (size * 0.8 + w * 0.04);
      ctx.fillStyle = i === 1 ? "#e6f86b" : "rgba(255,255,255,0.22)";
      ctx.beginPath();
      ctx.roundRect(x, y, size, size * 0.8, 10);
      ctx.fill();
    }
  };
  const big = display(2.5, 1.55, 640, paint("~/ecosystem", 40));
  big.mesh.position.set(0, 0.87, 0.053);
  lid.add(big.mesh);

  const phone = new Group();
  phone.position.set(1.75, 0.82, 0.45);
  phone.rotation.set(-0.2, -0.35, 0);
  root.add(phone);
  add(phone, slab(0.82, 1.57, 0.12, 0.13), kit.body, 0, 0, 0);
  const small = display(0.7, 1.43, 260, paint("sync", 34));
  small.mesh.position.z = 0.063;
  phone.add(small.mesh);
  add(root, box(0.6, 0.12, 0.5, 0.05), kit.trim, 1.75, 0.06, 0.4);

  const file = new Group();
  add(file, slab(0.44, 0.56, 0.06, 0.06), lime, 0, 0, 0);
  for (let i = 0; i < 3; i++) add(file, box(0.26, 0.035, 0.03, 0.012, 1), blue, 0, 0.1 - i * 0.1, 0.03);
  root.add(file);

  let phase = 0.25;
  const pose = () => {
    // there (0…1), a rest, and back (…2)
    const lap = phase % 2;
    const one = Math.min(1, (lap % 1) / 0.72);
    const e = one * one * (3 - 2 * one);
    const x = lap < 1 ? e : 1 - e;
    const arc = Math.sin(Math.PI * x);
    file.position.set(-0.5 + 2.2 * x, 1.05 + arc * 0.95 - 0.15 * x, 0.1 + 0.55 * x + arc * 0.3);
    file.rotation.set(0, arc * 0.8, arc * (lap < 1 ? -0.35 : 0.35));
    file.scale.setScalar(0.45 + 0.75 * Math.min(1, arc * 1.6));
  };
  pose();
  return {
    root,
    update(t) {
      if (!t.active || t.still) return false;
      phase += t.dt * 0.55;
      pose();
      return true;
    },
  };
}
