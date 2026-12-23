import {
  CatmullRomCurve3,
  Group,
  InstancedMesh,
  LatheGeometry,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  PlaneGeometry,
  SphereGeometry,
  TubeGeometry,
  Vector2,
  Vector3,
  type Material,
  type ShaderMaterial,
} from "three";
import type { RoomThing } from "@/data/room";
import { decal } from "@/lib/desk/decals";
import { add, box, cylinder, display, slab, type Kit } from "@/lib/desk/kit";
import {
  almaty, concert, diploma, hero, kyzylorda, nolan, onMap, places, race, scarf, scorsese, tarantino, western, world, type Picture,
} from "@/lib/desk/posters";
import { DESK } from "@/lib/desk/stations";
import type { Thing } from "@/lib/desk/things";
import { flat } from "@/lib/desk/toon";
import type { Theme } from "@/lib/theme";

/** Just behind the desk. The wall itself is the scene's background colour. */
export const WALL_Z = -DESK.depth / 2 - 0.15;

type Hanging = {
  id: RoomThing;
  picture: Picture;
  /** Centre on the wall and size; `tilt` in radians. */
  x: number;
  y: number;
  w: number;
  h: number;
  tilt?: number;
  frame?: "wood" | "black" | "paper" | "cloth";
  /** Texture width; the default suits a small poster. */
  px?: number;
};

const PICTURES: Hanging[] = [
  { id: "hero", picture: hero, x: -19.95, y: 3.2, w: 1.55, h: 2.2, tilt: 0.03, frame: "paper" },
  { id: "kyzylorda", picture: kyzylorda, x: -15.95, y: 3.3, w: 1.35, h: 1, tilt: -0.05, frame: "paper" },
  { id: "films", picture: tarantino, x: -10.7, y: 2.45, w: 1.3, h: 1.85, frame: "black" },
  { id: "films", picture: scorsese, x: -9.1, y: 2.45, w: 1.3, h: 1.85, frame: "black" },
  { id: "films", picture: nolan, x: -7.5, y: 2.45, w: 1.3, h: 1.85, frame: "black" },
  { id: "concert", picture: concert, x: -4.35, y: 3.95, w: 1.5, h: 2.1, tilt: -0.03, frame: "paper" },
  { id: "map", picture: world, x: 7.55, y: 3.15, w: 3.7, h: 2.1, frame: "wood", px: 1400 },
  { id: "race", picture: race, x: 11.35, y: 2.9, w: 1.35, h: 1.05, tilt: -0.05, frame: "paper" },
  { id: "diploma", picture: diploma, x: 18.35, y: 3.1, w: 1.9, h: 1.3, frame: "wood" },
  { id: "western", picture: western, x: 21.35, y: 2.15, w: 1.35, h: 1.9, frame: "black" },
];

export function buildWall(kit: Kit, shade: Material) {
  const root = new Group();
  root.position.z = WALL_Z;
  const things: Thing[] = [];
  const frames: Record<NonNullable<Hanging["frame"]>, ShaderMaterial> = {
    wood: flat("#b9703a"),
    black: kit.dark,
    paper: kit.key,
    cloth: flat("#a50044"),
  };
  let theme: Theme = "light";
  const prints: MeshBasicMaterial[] = [];

  /** A framed picture with its shadow on the wall. */
  function hang({ id, picture, x, y, w, h, tilt = 0, frame = "black", px = 512 }: Hanging) {
    const item = new Group();
    item.position.set(x, y, 0);
    item.rotation.z = tilt;
    const edge = frame === "cloth" ? 0 : frame === "paper" ? 0.03 : 0.09;
    const depth = frame === "wood" || frame === "black" ? 0.1 : 0.03;
    const shadow = new Mesh(new PlaneGeometry(w + edge * 2, h + edge * 2), shade);
    shadow.position.set(0.1, -0.12, -0.06);
    shadow.raycast = () => {};
    item.add(shadow);
    add(item, slab(w + edge * 2, h + edge * 2, depth, 0.04), frames[frame], 0, 0, 0);
    const print = display(w, h, px, (ctx, cw) => {
      ctx.scale(cw / 300, cw / 300);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      picture(ctx, (300 * h) / w, kit, theme);
    });
    print.mesh.position.z = depth / 2 + 0.008;
    item.add(print.mesh);
    prints.push(print.mesh.material as MeshBasicMaterial);
    root.add(item);
    things.push({ id, root: item });
    return { item, print };
  }
  for (const p of PICTURES) {
    const { item } = hang(p);
    if (p.id !== "map") continue;
    // Push pins for every city in `places`, leaning a little
    const needle = cylinder(0.008, 0.008, 0.1, 6);
    const head = new SphereGeometry(0.038, 16, 12);
    for (const { lat, lon, color } of places) {
      const [px, py] = onMap(lat, lon, p.w, p.h);
      const pin = new Group();
      pin.position.set(px - p.w / 2, p.h / 2 - py, 0.06);
      pin.rotation.set(1.2, 0, -0.25);
      item.add(pin);
      add(pin, needle, kit.trim, 0, 0.05, 0);
      add(pin, head, flat(color), 0, 0.12, 0);
    }
  }

  // A football scarf over a peg, one end longer than the other
  const gold = flat("#edbb00");
  for (const [x, y, h, tilt] of [[10.2, 3.52, 1.3, 0.05], [9.93, 3.38, 1.55, -0.04]]) {
    const { item } = hang({ id: "barca", picture: scarf, x, y, w: 0.42, h, tilt, frame: "cloth" });
    for (let i = 0; i < 6; i++) {
      add(item, box(0.035, 0.16, 0.02, 0.008, 1), gold, -0.175 + i * 0.07, -h / 2 - 0.07, 0);
    }
  }
  add(root, cylinder(0.07, 0.07, 0.3, 18).rotateX(Math.PI / 2), frames.wood, 10.06, 4.16, 0.1);

  // Finisher medals under the race number; a tap sets them swinging
  const medals = new Group();
  medals.position.set(11.4, 2.12, 0.05);
  root.add(medals);
  const swinging = ([["10", "#c98147"], ["21", "#c3c8d0"], ["42", "#e8b931"]] as const).map(
    ([km, metal], i) => {
      const medal = new Group();
      medal.position.x = (i - 1) * 0.5;
      medals.add(medal);
      add(medal, new SphereGeometry(0.045, 14, 10), kit.dark, 0, 0, 0.03);
      const ribbon = flat(["#154284", "#3bb273", "#d0312d"][i]);
      for (const side of [-1, 1]) {
        const strap = add(medal, box(0.09, 0.62, 0.02, 0.008, 1), ribbon, side * 0.045, -0.3, side * 0.008);
        strap.rotation.z = side * 0.12;
      }
      add(medal, cylinder(0.225, 0.225, 0.05, 36).rotateX(Math.PI / 2), flat(metal), 0, -0.78, 0.02);
      const face = decal(0.4, 0.4, (ctx) => {
        ctx.strokeStyle = "rgba(0,0,0,.35)";
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.arc(100, 100, 90, 0, 7);
        ctx.stroke();
        ctx.fillStyle = "#17171a";
        ctx.font = `800 82px ${kit.display}`;
        ctx.fillText(km, 100, 92);
        ctx.font = `800 30px ${kit.display}`;
        ctx.fillText("KM", 100, 148);
      });
      face.position.set(0, -0.78, 0.05);
      medal.add(face);
      return medal;
    },
  );
  let swing = 1;
  things.push({
    id: "medals",
    root: medals,
    tap: () => {
      swing = 0;
    },
    update(t) {
      if (swing >= 1) return false;
      swing = t.still ? 1 : Math.min(1, swing + t.dt / 2.2);
      swinging.forEach((medal, i) => {
        medal.rotation.z = Math.sin(swing * 16 + i * 0.5) * 0.3 * (1 - swing) ** 2;
      });
      return true;
    },
  });

  // The window: a big "picture" with glazing bars, a sill and a cactus on it
  const { item: window, print: view } = hang({
    id: "window", picture: almaty, x: -0.75, y: 4.15, w: 3.9, h: 2.5, frame: "paper",
  });
  const daylight = prints.pop()!; // the view is never dimmed
  const bars = kit.body;
  add(window, box(4.2, 0.16, 0.2, 0.04), bars, 0, 1.3, 0.05);
  for (const x of [-2, 2]) add(window, box(0.16, 2.6, 0.2, 0.04), bars, x, 0, 0.05);
  add(window, box(0.09, 2.5, 0.14, 0.03), bars, 0, 0, 0.05);
  add(window, box(4.5, 0.14, 0.5, 0.04), bars, 0, -1.33, 0.2);
  const pot = new Group();
  pot.position.set(1.5, -1.26, 0.25);
  window.add(pot);
  add(pot, cylinder(0.17, 0.13, 0.26, 20), flat("#c9683f"), 0, 0.13, 0);
  const green = flat("#4f9a5b");
  add(pot, box(0.17, 0.46, 0.17, 0.08), green, 0, 0.46, 0);
  add(pot, box(0.2, 0.09, 0.09, 0.04), green, 0.14, 0.42, 0);
  add(pot, box(0.09, 0.2, 0.09, 0.04), green, 0.21, 0.5, 0);

  // A cowboy hat on the corner of the western poster
  const hat = new Group();
  hat.position.set(21.95, 3.12, 0.16);
  hat.rotation.set(1.15, 0, -0.35, "ZXY");
  root.add(hat);
  const felt = flat("#8a5a34");
  const crown = [[0.001, 0.36], [0.17, 0.4], [0.24, 0.33], [0.29, 0.03], [0.5, 0], [0.62, 0.07], [0.62, 0.04], [0.5, -0.03], [0.001, -0.03]];
  const hatShape = new LatheGeometry(crown.map(([x, y]) => new Vector2(x, y)).reverse(), 36);
  hatShape.scale(1, 1, 0.8);
  add(hat, hatShape, felt, 0, 0, 0);
  const band = cylinder(0.285, 0.298, 0.07, 32);
  band.scale(1, 1, 0.8);
  add(hat, band, kit.dark, 0, 0.07, 0);
  things.push({ id: "western", root: hat });

  // Fairy lights over the computer
  const from = -7.6;
  const to = 4.4;
  const string = new CatmullRomCurve3(
    Array.from({ length: 13 }, (_, i) => new Vector3(from + ((to - from) * i) / 12, 5.75 - (i % 2) * 0.3, 0.05)),
  );
  const wire = new Mesh(new TubeGeometry(string, 120, 0.014, 5), new MeshBasicMaterial({ color: "#3a3a40" }));
  wire.raycast = () => {};
  root.add(wire);
  const glow = new MeshBasicMaterial();
  const COUNT = 37;
  const bulbs = new InstancedMesh(new SphereGeometry(0.06, 10, 8), glow, COUNT);
  bulbs.raycast = () => {};
  const place = new Matrix4();
  for (let i = 0; i < COUNT; i++) {
    const p = string.getPointAt(i / (COUNT - 1));
    bulbs.setMatrixAt(i, place.makeTranslation(p.x, p.y - 0.07, p.z + 0.02));
  }
  root.add(bulbs);

  return {
    root,
    things,
    setTheme(next: Theme) {
      theme = next;
      view.draw();
      daylight.color.set("#fff");
      for (const m of prints) m.color.set(next === "dark" ? "#a9a9b4" : "#ffffff");
      glow.color.set(next === "dark" ? "#ffd76a" : "#fff8dc");
    },
  };
}
