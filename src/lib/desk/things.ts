import {
  BufferGeometry,
  CircleGeometry,
  CatmullRomCurve3,
  CylinderGeometry,
  Group,
  LatheGeometry,
  Mesh,
  MeshBasicMaterial,
  Shape,
  SphereGeometry,
  TorusGeometry,
  TubeGeometry,
  Vector2,
  Vector3,
  type Object3D,
} from "three";
import type { RoomThing } from "@/data/room";
import { decal } from "@/lib/desk/decals";
import { add, approach, box, cylinder, display, extrude, rod, slab, type Kit, type Tick } from "@/lib/desk/kit";
import { flat } from "@/lib/desk/toon";

/** Something personal in the room. Unlike a `DeskObject` it opens no page. */
export type Thing = {
  root: Object3D;
  /** Its line in `dict.room`; decoration has none and ignores the pointer. */
  id?: RoomThing;
  /** Every frame. Returns true while something moved. */
  update?: (t: Tick) => boolean;
  /** Endless motion, about 12 times a second and only near the computer. */
  loop?: (ms: number) => void;
  tap?: () => void;
  /** Radius of the soft shadow under it, if it stands on the desk. */
  shadow?: number;
};

const at = (root: Object3D, x: number, y: number, z: number, turn = 0, size = 1) => {
  root.scale.setScalar(size);
  root.position.set(x, y, z);
  root.rotation.y = turn;
  return root;
};

/** Everything that stands on the desk, in world coordinates. */
export const buildThings = (kit: Kit): Thing[] => [
  rug(kit),
  mouse(kit),
  impala(kit),
  mug(),
  turntable(kit),
  cards(kit),
  figure(),
  statue(kit),
  gamepad(kit),
  football(kit),
];

/** The keyboard stands on a desk mat woven like a Persian rug. */
function rug(kit: Kit): Thing {
  const root = new Group();
  add(root, slab(6.5, 2.35, 0.05, 0.1).rotateX(-Math.PI / 2), kit.dark, 0, 0, 0);
  const weave = display(6.36, 2.21, 1024, (ctx, w, h) => {
    const red = "#c4312b";
    const cream = "#f3dfc0";
    const ink = "#1d1a22";
    ctx.fillStyle = ink;
    ctx.fillRect(0, 0, w, h);
    const diamond = (x: number, y: number, r: number, color: string, flatness = 1) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(x - r, y);
      ctx.lineTo(x, y - r * flatness);
      ctx.lineTo(x + r, y);
      ctx.lineTo(x, y + r * flatness);
      ctx.fill();
    };
    // Border: a row of small motifs between two thin lines
    const band = 46;
    for (let x = band / 2; x < w; x += (w - band) / 26) {
      for (const y of [band / 2, h - band / 2]) {
        diamond(x, y, 15, red);
        diamond(x, y, 6, cream);
      }
    }
    for (let y = band / 2; y < h; y += (h - band) / 8) {
      for (const x of [band / 2, w - band / 2]) {
        diamond(x, y, 15, red);
        diamond(x, y, 6, cream);
      }
    }
    ctx.fillStyle = cream;
    ctx.fillRect(band, band, w - band * 2, h - band * 2);
    ctx.fillStyle = red;
    ctx.fillRect(band + 7, band + 7, w - band * 2 - 14, h - band * 2 - 14);
    // Corners and field
    for (const x of [band + 7, w - band - 7]) {
      for (const y of [band + 7, h - band - 7]) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(band + 7, band + 7, w - band * 2 - 14, h - band * 2 - 14);
        ctx.clip();
        diamond(x, y, 124, ink);
        diamond(x, y, 100, cream);
        diamond(x, y, 84, ink);
        diamond(x, y, 40, red);
        ctx.restore();
      }
    }
    for (let i = 0; i < 11; i++) {
      for (const side of [-1, 1]) {
        const x = w * (0.2 + i * 0.06);
        const y = h / 2 + side * (70 + (i % 2) * 28);
        diamond(x, y, 12, cream);
        diamond(x, y, 5, ink);
      }
    }
    // Medallion
    diamond(w / 2, h / 2, 300, ink, 0.34);
    diamond(w / 2, h / 2, 268, cream, 0.34);
    diamond(w / 2, h / 2, 244, red, 0.34);
    diamond(w / 2, h / 2, 130, ink, 0.5);
    diamond(w / 2, h / 2, 90, cream, 0.5);
  });
  weave.mesh.rotation.x = -Math.PI / 2;
  weave.mesh.position.y = 0.03;
  root.add(weave.mesh);
  return { root: at(root, 0.75, 0.03, 1.72) };
}

function mouse(kit: Kit): Thing {
  const root = new Group();
  const shell = new SphereGeometry(0.3, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2);
  shell.scale(0.8, 0.5, 1.3);
  add(root, shell, kit.body, 0, 0, 0);
  add(root, box(0.045, 0.05, 0.12, 0.018, 1), kit.dark, 0, 0.125, -0.2);
  return { root: at(root, 2.75, 0.08, 1.75, 0.15) };
}

/** A black 1967 four-door, about as long as the keyboard is wide. */
function impala(kit: Kit): Thing {
  const root = new Group();
  const car = new Group();
  root.add(car);
  const paint = flat("#2a2a31");
  const chrome = flat("#d9d9de");
  const glass = flat("#e8dcb4");
  const lamps = new MeshBasicMaterial({ color: "#fff6d8" });

  // Side view, nose towards +x
  const body = new Shape();
  body.moveTo(-1.2, 0.2);
  body.lineTo(-1.24, 0.46).quadraticCurveTo(-1.2, 0.53, -1.05, 0.54);
  body.lineTo(-0.6, 0.57).lineTo(0.42, 0.56);
  body.lineTo(1.12, 0.5).quadraticCurveTo(1.24, 0.48, 1.22, 0.36);
  body.lineTo(1.2, 0.2).lineTo(-1.2, 0.2);
  add(car, extrude(body, 0.92, 0.04), paint, 0, 0, 0);
  const cabin = new Shape();
  cabin.moveTo(-0.86, 0.55);
  cabin.lineTo(-0.5, 0.83).lineTo(0.06, 0.83).lineTo(0.4, 0.55).lineTo(-0.86, 0.55);
  add(car, extrude(cabin, 0.76, 0.02), glass, 0, 0, 0);
  add(car, box(0.68, 0.06, 0.8, 0.025, 2), paint, -0.22, 0.84, 0);
  for (const side of [-1, 1]) {
    // Pillars, chrome line, wheels
    add(car, box(0.07, 0.3, 0.03, 0.01, 1), paint, -0.2, 0.69, side * 0.38);
    const rear = add(car, box(0.12, 0.44, 0.03, 0.01, 1), paint, -0.66, 0.69, side * 0.38);
    rear.rotation.z = -0.9;
    const front = add(car, box(0.05, 0.42, 0.03, 0.01, 1), paint, 0.23, 0.69, side * 0.38);
    front.rotation.z = 0.88;
    add(car, box(2.2, 0.03, 0.02, 0.008, 1), chrome, 0, 0.34, side * 0.46);
    for (const x of [-0.72, 0.74]) {
      const wheel = add(car, cylinder(0.2, 0.2, 0.14, 24).rotateX(Math.PI / 2), kit.dark, x, 0.2, side * 0.4);
      add(wheel, cylinder(0.12, 0.12, 0.03, 20).rotateX(Math.PI / 2), chrome, 0, 0, side * 0.07);
    }
  }
  add(car, box(0.07, 0.1, 0.98, 0.03, 2), chrome, 1.24, 0.27, 0);
  add(car, box(0.07, 0.1, 0.98, 0.03, 2), chrome, -1.24, 0.27, 0);
  add(car, box(0.03, 0.12, 0.8, 0.01, 1), chrome, 1.215, 0.41, 0);
  for (const z of [-0.36, -0.22, 0.22, 0.36]) {
    const lamp = new Mesh(cylinder(0.055, 0.055, 0.03, 16).rotateZ(Math.PI / 2), lamps);
    lamp.position.set(1.24, 0.41, z);
    car.add(lamp);
  }
  for (const z of [-0.32, 0.32]) add(car, box(0.03, 0.08, 0.2, 0.01, 1), flat(kit.red), -1.25, 0.42, z);

  // A tap takes it for a short drive.
  let trip = 1;
  return {
    id: "impala",
    root: at(root, 1.5, 0, 3.85, 0.3, 0.76),
    shadow: 1,
    tap: () => {
      if (trip >= 1) trip = 0;
    },
    update(t) {
      if (trip >= 1) return false;
      trip = t.still ? 1 : Math.min(1, trip + t.dt / 1.6);
      const s = Math.sin(trip * Math.PI);
      car.position.x = s * s * 0.8;
      car.rotation.z = Math.sin(trip * Math.PI * 2) * 0.05;
      lamps.color.set(trip < 1 && Math.floor(trip * 8) % 2 ? "#ffd23f" : "#fff6d8");
      return true;
    },
  };
}

/** A cream mug, red inside, with a tower and gulls on the front. */
function mug(): Thing {
  const root = new Group();
  const cream = flat("#f6f0e2");
  add(root, cylinder(0.46, 0.4, 0.98, 36), cream, 0, 0.49, 0);
  add(root, cylinder(0.4, 0.4, 0.02, 32), flat("#a3131c"), 0, 0.975, 0);
  add(root, cylinder(0.33, 0.33, 0.02, 32), flat("#4a2a18"), 0, 0.985, 0);
  add(root, new TorusGeometry(0.24, 0.065, 12, 28), cream, -0.52, 0.52, 0);
  const drawing = decal(0.8, 0.8, (ctx, w, h) => {
    ctx.fillStyle = "#6fb5d8";
    ctx.beginPath();
    ctx.ellipse(w / 2, h - 22, 88, 16, 0, 0, 7);
    ctx.fill();
    ctx.fillStyle = "#d9a441";
    ctx.fillRect(56, h - 66, 88, 40);
    ctx.fillStyle = "#2b2b33";
    for (const x of [66, 88, 110, 128]) ctx.fillRect(x, h - 54, 9, 14);
    ctx.fillRect(84, h - 122, 32, 56);
    ctx.fillRect(78, h - 128, 44, 8);
    ctx.fillRect(90, h - 146, 20, 18);
    ctx.beginPath();
    ctx.moveTo(86, h - 146);
    ctx.lineTo(100, h - 172);
    ctx.lineTo(114, h - 146);
    ctx.fill();
    ctx.strokeStyle = "#2b2b33";
    ctx.lineWidth = 4;
    for (const [x, y] of [[30, 60], [150, 44], [168, 78]]) {
      ctx.beginPath();
      ctx.arc(x, y, 9, Math.PI, 0);
      ctx.arc(x + 18, y, 9, Math.PI, 0);
      ctx.stroke();
    }
  });
  // Wrapped around the front of the mug
  const print = new Mesh(
    new CylinderGeometry(0.455, 0.415, 0.76, 20, 1, true, -0.85, 1.7),
    drawing.material,
  );
  print.raycast = () => {};
  print.position.y = 0.47;
  root.add(print);

  const steam = new MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.55, depthWrite: false });
  const wisps = [-0.13, 0.1].map((x, i) => {
    const curve = new CatmullRomCurve3(
      [0, 1, 2, 3, 4].map((n) => new Vector3((n % 2 ? 0.07 : -0.05) * (i ? -1 : 1), n * 0.17, 0)),
    );
    const wisp = new Mesh(new TubeGeometry(curve, 24, 0.022, 6), steam);
    wisp.position.set(x, 1.05, 0);
    wisp.raycast = () => {};
    root.add(wisp);
    return wisp;
  });
  return {
    id: "mug",
    root: at(root, -1.15, 0, 3.6, 0.5, 0.78),
    shadow: 0.55,
    loop(ms) {
      wisps.forEach((wisp, i) => {
        const p = (ms / 2600 + i * 0.5) % 1;
        wisp.position.y = 1.0 + p * 0.3;
        wisp.scale.set(1 + p * 0.5, 0.4 + Math.sin(p * Math.PI) * 0.7, 1);
        wisp.rotation.y = ms / 1900 + i;
      });
    },
  };
}

/** Always on. A tap stops the record or starts it again. */
function turntable(kit: Kit): Thing {
  const root = new Group();
  add(root, box(2.15, 0.3, 1.75, 0.07), flat("#b9703a"), 0, 0.2, 0);
  for (const x of [-0.85, 0.85]) {
    for (const z of [-0.65, 0.65]) add(root, cylinder(0.1, 0.1, 0.08, 14), kit.dark, x, 0.04, z);
  }
  add(root, cylinder(0.76, 0.76, 0.06, 44), kit.trim, -0.24, 0.37, 0);
  const record = add(root, cylinder(0.72, 0.72, 0.03, 44), flat("#222228"), -0.24, 0.415, 0);
  const face = decal(1.4, 1.4, (ctx) => {
    const ring = (r: number, color: string) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(100, 100, r, 0, 7);
      ctx.fill();
    };
    ctx.strokeStyle = "#4c4c56";
    ctx.lineWidth = 1.6;
    for (const r of [52, 64, 76, 88]) {
      ctx.beginPath();
      ctx.arc(100, 100, r, 0, 7);
      ctx.stroke();
    }
    // light on the grooves, so the spin shows
    ctx.fillStyle = "rgba(255,255,255,0.13)";
    for (const a of [0.3, Math.PI + 0.3]) {
      ctx.beginPath();
      ctx.moveTo(100, 100);
      ctx.arc(100, 100, 94, a, a + 0.45);
      ctx.fill();
    }
    ring(38, "#e0553d");
    ring(4, "#222228");
    ctx.fillStyle = "#fff";
    ctx.font = `800 17px ${kit.display}`;
    ctx.fillText("808", 100, 82);
  });
  face.rotation.x = -Math.PI / 2;
  face.position.y = 0.018;
  record.add(face);

  const arm = new Group();
  arm.position.set(0.82, 0.35, -0.55);
  root.add(arm);
  add(arm, cylinder(0.13, 0.15, 0.2, 20), kit.dark, 0, 0.08, 0);
  rod(arm, new Vector3(0, 0.2, 0), new Vector3(0, 0.16, 1.05), 0.028, kit.trim);
  add(arm, box(0.12, 0.07, 0.2, 0.02, 2), kit.dark, 0, 0.13, 1.08);
  add(root, cylinder(0.08, 0.08, 0.06, 16), flat(kit.marker), 0.85, 0.37, 0.62);

  let on = true;
  let swing = -0.42;
  arm.rotation.y = swing;
  return {
    id: "turntable",
    root: at(root, 4.05, 0, 3.35, 0.3, 0.86),
    shadow: 1.2,
    tap: () => {
      on = !on;
    },
    update(t) {
      const before = swing;
      swing = approach(swing, on ? -0.42 : 0.12, 5, t);
      arm.rotation.y = swing;
      return swing !== before;
    },
    loop(ms) {
      if (on) record.rotation.y = -ms / 520;
    },
  };
}

const SUITS = ["♠", "♥", "♣", "♦"];
const RANKS = ["A", "K", "Q", "J", "10", "7"];

/** A deck of cards; a tap turns up another one. */
function cards(kit: Kit): Thing {
  const root = new Group();
  add(root, box(0.66, 0.2, 0.92, 0.03), kit.key, 0, 0.1, 0);
  let n = 2;
  const face = display(0.6, 0.86, 240, (ctx, w, h) => {
    const suit = SUITS[n % 4];
    ctx.fillStyle = "#fffdf8";
    ctx.beginPath();
    ctx.roundRect(0, 0, w, h, 18);
    ctx.fill();
    ctx.fillStyle = n % 2 ? "#d0312d" : "#17171a";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `800 46px ${kit.display}`;
    ctx.fillText(RANKS[n % RANKS.length], 46, 44);
    ctx.font = "150px serif";
    ctx.fillText(suit, w / 2, h / 2 + 24);
  });
  face.mesh.rotation.x = -Math.PI / 2;
  face.mesh.position.y = 0.205;
  root.add(face.mesh);
  let jump = 1;
  return {
    id: "cards",
    root: at(root, 4.75, 0, 1.1, -0.35),
    tap: () => {
      n += 5;
      face.draw();
      jump = 0;
    },
    update(t) {
      if (jump >= 1) return false;
      jump = t.still ? 1 : Math.min(1, jump + t.dt * 3);
      face.mesh.position.y = 0.205 + Math.sin(jump * Math.PI) * 0.4;
      face.mesh.rotation.z = (1 - jump) * Math.PI * 2;
      return true;
    },
  };
}

/** A little red and black brick figure, sitting on top of the computer. */
function figure(): Thing {
  const root = new Group();
  const red = flat("#d3222a");
  const black = flat("#26262b");
  const white = flat("#ffffff");
  const head = new Group();
  head.position.y = 0.62;
  root.add(head);
  add(head, box(0.56, 0.46, 0.46, 0.03, 2), red, 0, 0, 0);
  add(head, box(0.3, 0.08, 0.3, 0.02, 1), red, 0, 0.26, 0);
  for (const side of [-1, 1]) {
    const patch = add(head, box(0.17, 0.27, 0.03, 0.01, 1), black, side * 0.14, 0, 0.23);
    add(patch, box(0.1, 0.08, 0.03, 0.01, 1), white, 0, 0.02, 0.015);
    add(root, box(0.12, 0.24, 0.16, 0.02, 1), black, side * 0.24, 0.28, 0);
    add(root, box(0.15, 0.13, 0.34, 0.02, 1), side < 0 ? red : black, side * 0.1, 0.07, 0.12);
  }
  add(root, box(0.36, 0.28, 0.24, 0.02, 1), red, 0, 0.28, 0);
  add(root, box(0.37, 0.06, 0.25, 0.01, 1), black, 0, 0.19, 0);
  let nod = 1;
  return {
    id: "figure",
    root: at(root, -0.95, 3.26, -0.1, 0.25),
    tap: () => {
      nod = 0;
    },
    update(t) {
      if (nod >= 1) return false;
      nod = t.still ? 1 : Math.min(1, nod + t.dt * 1.1);
      head.rotation.y = nod * Math.PI * 2;
      return true;
    },
  };
}

/** Best developer in a supporting role. */
function statue(kit: Kit): Thing {
  const root = new Group();
  const gold = flat("#e3b341");
  add(root, cylinder(0.3, 0.34, 0.26, 32), kit.dark, 0, 0.13, 0);
  const profile = [
    [0.001, 0.26], [0.17, 0.26], [0.17, 0.31], [0.08, 0.34], [0.075, 0.5], [0.12, 0.78],
    [0.1, 0.95], [0.19, 1.25], [0.17, 1.36], [0.06, 1.41], [0.055, 1.46], [0.001, 1.46],
  ].map(([x, y]) => new Vector2(x, y));
  const figure: BufferGeometry = new LatheGeometry(profile, 24);
  figure.scale(1, 1, 0.75);
  add(root, figure, gold, 0, 0, 0);
  add(root, new SphereGeometry(0.115, 20, 14), gold, 0, 1.55, 0);
  return { id: "statue", root: at(root, -2.75, 0, -2.7), shadow: 0.5 };
}

function gamepad(kit: Kit): Thing {
  const root = new Group();
  const s = new Shape();
  s.moveTo(-0.42, 0.3);
  s.lineTo(0.42, 0.3).quadraticCurveTo(0.66, 0.3, 0.74, 0.02);
  s.quadraticCurveTo(0.86, -0.46, 0.66, -0.48).quadraticCurveTo(0.52, -0.48, 0.38, -0.18);
  s.lineTo(-0.38, -0.18).quadraticCurveTo(-0.52, -0.48, -0.66, -0.48);
  s.quadraticCurveTo(-0.86, -0.46, -0.74, 0.02).quadraticCurveTo(-0.66, 0.3, -0.42, 0.3);
  const pad = new Group();
  pad.rotation.x = -Math.PI / 2 + 0.12;
  pad.position.y = 0.16;
  root.add(pad);
  add(pad, extrude(s, 0.22, 0.05), kit.body, 0, 0, 0);
  const stick = cylinder(0.1, 0.1, 0.12, 20).rotateX(Math.PI / 2);
  for (const x of [-0.24, 0.24]) add(pad, stick, kit.dark, x, -0.05, 0.13);
  add(pad, box(0.24, 0.08, 0.06, 0.015, 1), kit.dark, -0.46, 0.12, 0.12);
  add(pad, box(0.08, 0.24, 0.06, 0.015, 1), kit.dark, -0.46, 0.12, 0.12);
  const dot = cylinder(0.045, 0.045, 0.06, 14).rotateX(Math.PI / 2);
  ["#5b8def", "#d3222a", "#3bb273", "#f2b705"].forEach((color, i) => {
    const a = (i * Math.PI) / 2;
    add(pad, dot, flat(color), 0.47 + 0.1 * Math.cos(a), 0.12 + 0.1 * Math.sin(a), 0.12);
  });
  return { id: "gamepad", root: at(root, 19.6, 0, 2.1, 0.35), shadow: 0.7 };
}

/** A classic football; a tap kicks it up. */
function football(kit: Kit): Thing {
  const R = 0.44;
  const root = new Group();
  const ball = new Group();
  ball.position.y = R;
  root.add(ball);
  add(ball, new SphereGeometry(R, 32, 22), kit.key, 0, 0, 0);
  // Twelve patches, at the corners of an icosahedron
  const g = (1 + Math.sqrt(5)) / 2;
  const patch = new CircleGeometry(0.155, 5);
  const ink = new MeshBasicMaterial({ color: "#1d1d22" });
  for (const a of [-1, 1]) {
    for (const b of [-g, g]) {
      for (const p of [[0, a, b], [a, b, 0], [b, 0, a]]) {
        const mesh = new Mesh(patch, ink);
        mesh.position.set(p[0], p[1], p[2]).setLength(R + 0.004);
        mesh.lookAt(mesh.position.clone().multiplyScalar(2));
        ball.add(mesh);
      }
    }
  }
  ball.rotation.set(0.35, 0.3, 0);
  let kick = 1;
  return {
    id: "barca",
    root: at(root, 9.35, 0, 0.9),
    shadow: 0.42,
    tap: () => {
      if (kick >= 1) kick = 0;
    },
    update(t) {
      if (kick >= 1) return false;
      kick = t.still ? 1 : Math.min(1, kick + t.dt / 1.3);
      // One high bounce, then a small one
      const high = kick < 0.68;
      const p = high ? kick / 0.68 : (kick - 0.68) / 0.32;
      ball.position.y = R + 4 * p * (1 - p) * (high ? 1.5 : 0.35);
      ball.rotation.x = 0.35 + kick * Math.PI * 4;
      return true;
    },
  };
}
