import { Group, PlaneGeometry, Shape, type Mesh } from "three";
import { decal } from "@/lib/desk/decals";
import { add, approach, box, extrude, type DeskObject, type Kit } from "@/lib/desk/kit";
import { flat } from "@/lib/desk/toon";

const BARS = 17;
const PAGE = 1.86;

/** Height of an open page at `u` (0 at the spine, 1 at the edge). */
const arch = (u: number) => 0.13 + 0.24 * Math.sin(Math.PI * Math.min(1, u * 0.86 + 0.07)) * (1 - 0.45 * u);

function pageBlock() {
  const s = new Shape();
  s.moveTo(0, 0);
  for (let i = 0; i <= 16; i++) s.lineTo((i / 16) * PAGE, arch(i / 16));
  s.lineTo(PAGE, 0).lineTo(0, 0);
  return extrude(s, 2.42, 0.012);
}

/** A printed sheet that follows the arch of the page on `side`. */
function curvedSheet(w: number, h: number, side: number) {
  const g = new PlaneGeometry(w, h, 16, 1);
  const p = g.getAttribute("position");
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i) + (side * PAGE) / 2;
    p.setXYZ(i, x, arch(Math.abs(x) / PAGE) + 0.006, -p.getY(i));
  }
  return g;
}

/** Mindwave, an educational platform: a book with a wave rising from it. */
export function buildBook(kit: Kit): DeskObject {
  const root = new Group();
  const cover = flat("#17171a");
  add(root, box(3.9, 0.1, 2.6, 0.05), cover, 0, 0.06, 0);
  const block = pageBlock();
  for (const side of [-1, 1]) {
    const page = add(root, block, kit.key, side * 0.012, 0.11, 0);
    if (side < 0) page.rotation.y = Math.PI;
    const print = decal(1.5, 2, (ctx, w) => {
      ctx.fillStyle = "#a9a7b5";
      if (side < 0) {
        ctx.fillRect(0, 8, w * 0.62, 16);
        for (let i = 0; i < 9; i++) ctx.fillRect(0, 52 + i * 24, w * (i % 4 === 3 ? 0.55 : 1), 6);
        return;
      }
      // the right page: a chart, then text
      ["#6a5cff", "#17171a", "#6a5cff", "#17171a", "#6a5cff"].forEach((color, i) => {
        const tall = [44, 70, 58, 96, 112][i];
        ctx.fillStyle = color;
        ctx.fillRect(i * 41, 124 - tall, 30, tall);
      });
      ctx.fillStyle = "#a9a7b5";
      for (let i = 0; i < 5; i++) ctx.fillRect(0, 148 + i * 24, w * (i === 4 ? 0.5 : 1), 6);
    });
    // Lay the print over the arch of the page.
    print.geometry.dispose();
    print.geometry = curvedSheet(1.5, 2, side);
    print.position.set(side * 0.012, 0.11, 0);
    root.add(print);
  }

  const lime = flat(kit.marker);
  const violet = flat("#6a5cff");
  const shape = box(0.13, 1, 0.13, 0.06, 2);
  const bars: Mesh[] = [];
  for (let i = 0; i < BARS; i++) {
    bars.push(add(root, shape, i % 2 ? violet : lime, (i - (BARS - 1) / 2) * 0.2, 1.5, 0));
  }

  let energy = 0;
  let boost = 0;
  const pose = (time: number) =>
    bars.forEach((bar, i) => {
      const x = i / (BARS - 1);
      const hill = Math.sin(Math.PI * x);
      const wave = Math.sin(x * 9 - time) * 0.5 + Math.sin(x * 4 + time * 0.7) * 0.5;
      bar.scale.y = 0.16 + hill * (0.25 + energy * (0.75 + 0.6 * wave));
      bar.position.y = 1.55 + wave * hill * 0.16 * energy;
    });
  pose(0);

  return {
    root,
    tap: () => {
      boost = 1;
    },
    update(t) {
      const before = energy;
      boost = approach(boost, 0, 1.2, t);
      energy = approach(energy, t.active ? 0.45 + 0.75 * t.progress + boost * 0.7 : 0.3, 4, t);
      if (!t.active && energy === before) return false;
      pose(t.still ? 1 : t.now / 420);
      return t.active ? !t.still || energy !== before : true;
    },
  };
}
