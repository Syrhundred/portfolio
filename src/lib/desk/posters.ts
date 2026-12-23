import { HOME } from "@/data/earth";
import { isLand } from "@/lib/globe";
import type { Theme } from "@/lib/theme";

/*
 * The pictures on the wall, drawn with canvas 2D in a space 300 units wide.
 * All original: they nod at films, games and records without copying artwork.
 */

type Ctx = CanvasRenderingContext2D;
export type Fonts = { mono: string; display: string };
export type Picture = (ctx: Ctx, h: number, f: Fonts, theme: Theme) => void;

const W = 300;
const fill = (ctx: Ctx, h: number, color: string) => {
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, W, h);
};
const shape = (ctx: Ctx, color: string, points: number[][]) => {
  ctx.fillStyle = color;
  ctx.beginPath();
  points.forEach(([x, y]) => ctx.lineTo(x, y));
  ctx.closePath();
  ctx.fill();
};
const disc = (ctx: Ctx, color: string, x: number, y: number, rx: number, ry = rx, turn = 0) => {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, turn, 0, Math.PI * 2);
  ctx.fill();
};
const text = (ctx: Ctx, font: string, color: string, s: string, x: number, y: number) => {
  ctx.font = font;
  ctx.fillStyle = color;
  ctx.fillText(s, x, y);
};

/** Almaty under the mountains; night when the site is dark. */
export const almaty: Picture = (ctx, h, _f, theme) => {
  const night = theme === "dark";
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, night ? "#141b3c" : "#7cc4ee");
  sky.addColorStop(1, night ? "#3a3f78" : "#e6f4fa");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, h);
  if (night) {
    for (let i = 0; i < 40; i++) disc(ctx, "#fff", (i * 73) % W, (i * 41) % (h * 0.45), i % 5 ? 0.8 : 1.6);
    disc(ctx, "#f6efc9", 238, 36, 15);
    disc(ctx, "#1c2449", 231, 32, 13);
  } else {
    disc(ctx, "#fff3b0", 240, 38, 17);
    for (const [x, y] of [[60, 34], [150, 22]]) {
      disc(ctx, "#fff", x, y, 22, 7);
      disc(ctx, "#fff", x + 14, y - 5, 13, 8);
    }
  }
  const far = night ? "#39406b" : "#7f9cc0";
  const near = night ? "#262c50" : "#50719b";
  const snow = night ? "#aab4dd" : "#ffffff";
  const peak = (x: number, y: number, half: number, color: string) => {
    shape(ctx, color, [[x - half, h], [x, y], [x + half, h]]);
    const k = 0.3;
    const d = (h - y) * k;
    shape(ctx, snow, [
      [x, y], [x + half * k, y + d], [x + half * k * 0.45, y + d * 0.72], [x + half * 0.04, y + d * 1.12],
      [x - half * k * 0.45, y + d * 0.76], [x - half * k, y + d],
    ]);
  };
  peak(40, h * 0.36, 130, far);
  peak(265, h * 0.32, 140, far);
  peak(150, h * 0.2, 150, near);
  peak(75, h * 0.48, 100, near);
  peak(228, h * 0.46, 105, near);
  shape(ctx, night ? "#17301f" : "#4f8a4c", [
    [0, h], [0, h * 0.8], [70, h * 0.74], [150, h * 0.8], [225, h * 0.7], [W, h * 0.78], [W, h],
  ]);
  // The TV tower on Kok Tobe
  ctx.fillStyle = night ? "#c9cde6" : "#f7f7f7";
  ctx.fillRect(223, h * 0.44, 4, h * 0.27);
  ctx.fillRect(219, h * 0.55, 12, 6);
  disc(ctx, "#e5484d", 225, h * 0.44, 2.6);
  for (let i = 0; i < 16; i++) {
    const tall = 16 + ((i * 37) % 26);
    const x = i * 19 - 2;
    ctx.fillStyle = night ? "#10142b" : i % 2 ? "#e9e2d3" : "#cfd8de";
    ctx.fillRect(x, h - tall, 17, tall);
    ctx.fillStyle = night ? "#ffd76a" : "#8fa3b0";
    for (let y = h - tall + 5; y < h - 4; y += 8) {
      for (const dx of [3, 10]) if (!night || (i * 7 + y * 3 + dx) % 3 > 0.9) ctx.fillRect(x + dx, y, 3.4, 4);
    }
  }
};

/** A case with something glowing in it. */
export const tarantino: Picture = (ctx, h, f) => {
  fill(ctx, h, "#f5c518");
  for (let i = -3; i <= 3; i++) {
    shape(ctx, "#ffe27a", [[150, 230], [150 + i * 74 - 20, 40], [150 + i * 74 + 20, 40]]);
  }
  const slab = (color: string, x: number, y: number, w: number, tall: number, r: number) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(x, y, w, tall, r);
    ctx.fill();
  };
  // Lid up, light inside, handle on the near side
  slab("#17171a", 52, 96, 196, 112, 10);
  slab("#8a5a2b", 62, 106, 176, 102, 5);
  disc(ctx, "#fff6cf", 150, 208, 98, 34);
  disc(ctx, "#ffffff", 150, 210, 66, 18);
  slab("#17171a", 44, 210, 212, 82, 8);
  slab("#3a3a40", 44, 210, 212, 8, 4);
  ctx.strokeStyle = "#8a5a2b";
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.roundRect(120, 240, 60, 26, 10);
  ctx.stroke();
  ctx.fillStyle = "#17171a";
  ctx.fillRect(0, h - 96, W, 96);
  text(ctx, `800 29px ${f.display}`, "#f5c518", "TARANTINO", 150, h - 47);
};

/** A yellow cab in the rain. */
export const scorsese: Picture = (ctx, h, f) => {
  fill(ctx, h, "#12303a");
  for (let i = 0; i < 9; i++) {
    const tall = 90 + ((i * 53) % 110);
    ctx.fillStyle = "#0c2229";
    ctx.fillRect(i * 36 - 8, 270 - tall, 32, tall);
    ctx.fillStyle = "#e8b84a";
    for (let y = 280 - tall; y < 250; y += 22) if ((i + y) % 3) ctx.fillRect(i * 36 + (y % 2) * 8, y, 6, 8);
  }
  fill2(ctx, "#0a191e", 268, h);
  ctx.fillStyle = "#f2b01e";
  ctx.beginPath();
  ctx.roundRect(38, 238, 224, 54, 16);
  ctx.fill();
  shape(ctx, "#f2b01e", [[84, 242], [108, 200], [196, 200], [222, 242]]);
  shape(ctx, "#bfe3ea", [[98, 240], [114, 208], [147, 208], [147, 240]]);
  shape(ctx, "#bfe3ea", [[154, 240], [154, 208], [190, 208], [208, 240]]);
  ctx.fillStyle = "#fff";
  ctx.fillRect(130, 184, 42, 16);
  text(ctx, `800 11px ${f.display}`, "#111", "TAXI", 151, 193);
  for (let i = 0; i < 20; i++) {
    ctx.fillStyle = (i % 2 ? 1 : 0) ? "#111" : "#fff";
    ctx.fillRect(46 + i * 10.4, 258, 10.4, 8);
  }
  for (const x of [90, 212]) {
    disc(ctx, "#111", x, 292, 22);
    disc(ctx, "#9aa", x, 292, 9);
  }
  ctx.strokeStyle = "rgba(255,255,255,.35)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 46; i++) {
    const x = (i * 67) % 320;
    const y = (i * 97) % 330;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - 7, y + 24);
    ctx.stroke();
  }
  text(ctx, `800 31px ${f.display}`, "#f2b01e", "SCORSESE", 150, h - 47);
};
const fill2 = (ctx: Ctx, color: string, from: number, to: number) => {
  ctx.fillStyle = color;
  ctx.fillRect(0, from, W, to - from);
};

/** A spinning top under a city folding over itself. */
export const nolan: Picture = (ctx, h, f) => {
  fill(ctx, h, "#c9d3da");
  for (let i = 0; i < 12; i++) {
    const tall = 40 + ((i * 47) % 70);
    ctx.fillStyle = i % 2 ? "#5d7280" : "#7b909d";
    ctx.fillRect(i * 26 - 4, 0, 24, tall + 10);
    ctx.fillStyle = "#dfe7eb";
    for (let y = 8; y < tall; y += 13) ctx.fillRect(i * 26 + 3, y, 8, 5);
  }
  fill2(ctx, "#2f3d47", 296, h);
  disc(ctx, "#1f2a31", 150, 312, 66, 9);
  shape(ctx, "#20262b", [[146, 150], [154, 150], [156, 212], [144, 212]]);
  shape(ctx, "#8c3b2a", [[86, 224], [150, 204], [214, 224], [150, 306]]);
  shape(ctx, "#b8553c", [[86, 224], [150, 204], [150, 306]]);
  disc(ctx, "#d98a6a", 150, 222, 62, 13);
  text(ctx, `800 40px ${f.display}`, "#ffffff", "NOLAN", 150, h - 47);
};

/** A dome lit from inside, one person on top. */
export const concert: Picture = (ctx, h, f) => {
  fill(ctx, h, "#141014");
  for (let i = -5; i <= 5; i++) {
    shape(ctx, i % 2 ? "#3a1d16" : "#592616", [[150, 250], [150 + i * 60 - 16, 40], [150 + i * 60 + 16, 40]]);
  }
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, W, 290);
  ctx.clip();
  disc(ctx, "#ff7a2f", 150, 300, 118);
  disc(ctx, "#ffb45c", 150, 314, 100);
  disc(ctx, "#ffe3ac", 150, 334, 80);
  ctx.restore();
  // the figure
  disc(ctx, "#000", 150, 140, 7);
  shape(ctx, "#000", [[139, 150], [161, 150], [158, 172], [156, 186], [144, 186], [142, 172]]);
  // the crowd
  for (let i = 0; i < 24; i++) {
    disc(ctx, "#000", i * 13.4, 300 - ((i * 7) % 9), 9);
    if (i % 4 === 1) shape(ctx, "#000", [[i * 13.4 + 3, 300], [i * 13.4 + 9, 266], [i * 13.4 + 13, 300]]);
  }
  fill2(ctx, "#000", 298, h);
  text(ctx, `800 78px ${f.display}`, "#ffffff", "YE", 150, h - 88);
  text(ctx, `22px ${f.mono}`, "#ff9a4d", "LIVE · ISTANBUL", 150, h - 32);
};

/** A cover for the show: the hero bursting up over the city. */
export const hero: Picture = (ctx, h, f) => {
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, "#1583c7");
  sky.addColorStop(1, "#a9e2f7");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, h);
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    shape(ctx, "rgba(255,255,255,.16)", [
      [150, 235], [150 + 420 * Math.cos(a), 235 + 420 * Math.sin(a)],
      [150 + 420 * Math.cos(a + 0.2), 235 + 420 * Math.sin(a + 0.2)],
    ]);
  }
  for (let i = 0; i < 13; i++) {
    const tall = 34 + ((i * 41) % 52);
    ctx.fillStyle = i % 2 ? "#23507a" : "#2f6796";
    ctx.fillRect(i * 24 - 5, h - tall, 23, tall);
    ctx.fillStyle = "#ffe14d";
    for (let y = h - tall + 8; y < h - 6; y += 13) ctx.fillRect(i * 24 + ((i + y) % 2) * 8, y, 4, 6);
  }
  for (const [x, y, r] of [[34, 330, 34], [92, 352, 30], [212, 350, 34], [272, 326, 32], [150, 362, 30]]) {
    disc(ctx, "#ffffff", x, y, r * 1.4, r * 0.62);
  }
  const yellow = "#ffd91a";
  const blue = "#1f6fd0";
  const black = "#17171a";
  // Legs trailing into the clouds
  shape(ctx, blue, [[128, 262], [150, 262], [140, 350], [118, 350]]);
  shape(ctx, blue, [[152, 262], [174, 262], [190, 326], [170, 332]]);
  // Torso: yellow chest, black sides
  shape(ctx, black, [[106, 166], [194, 166], [178, 270], [124, 270]]);
  shape(ctx, yellow, [[118, 162], [182, 162], [168, 244], [150, 262], [132, 244]]);
  // One arm down, the other punching up
  shape(ctx, yellow, [[108, 162], [124, 182], [92, 236], [76, 226]]);
  disc(ctx, blue, 82, 236, 15);
  shape(ctx, yellow, [[176, 178], [196, 164], [236, 104], [214, 92]]);
  disc(ctx, blue, 228, 92, 21);
  ctx.strokeStyle = black;
  ctx.lineWidth = 2.5;
  for (const dx of [-8, 0, 8]) {
    ctx.beginPath();
    ctx.moveTo(228 + dx, 76);
    ctx.lineTo(228 + dx, 90);
    ctx.stroke();
  }
  // Head: blue cowl, goggles, dark hair
  shape(ctx, blue, [[134, 150], [166, 150], [170, 170], [130, 170]]);
  disc(ctx, blue, 150, 130, 27, 31);
  disc(ctx, "#eebf96", 150, 140, 19, 19);
  shape(ctx, black, [[122, 124], [128, 94], [146, 88], [160, 90], [176, 98], [179, 124], [168, 112], [150, 116], [134, 111]]);
  disc(ctx, yellow, 140, 131, 10.5, 8);
  disc(ctx, yellow, 160, 131, 10.5, 8);
  disc(ctx, "#ffffff", 140, 131, 7, 5);
  disc(ctx, "#ffffff", 160, 131, 7, 5);
  ctx.strokeStyle = "#7a4a30";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(143, 150);
  ctx.lineTo(157, 149);
  ctx.stroke();
  // Title
  ctx.font = `800 35px ${f.display}`;
  ctx.lineJoin = "round";
  ctx.strokeStyle = black;
  ctx.lineWidth = 9;
  ctx.strokeText("INVINCIBLE", 150, 42, 276);
  ctx.fillStyle = yellow;
  ctx.fillText("INVINCIBLE", 150, 42, 276);
};

/** Home town: the steppe, the Syr Darya, and a launch from Baikonur far off. */
export const kyzylorda: Picture = (ctx, h, f) => {
  const sky = ctx.createLinearGradient(0, 0, 0, h * 0.66);
  sky.addColorStop(0, "#f2784b");
  sky.addColorStop(1, "#ffd89a");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, h);
  disc(ctx, "#fff1c9", 84, h * 0.52, 30);
  // Rocket and its trail
  shape(ctx, "#fff6e6", [[232, 62], [240, 62], [250, h * 0.62], [226, h * 0.62]]);
  shape(ctx, "#ffb545", [[231, 60], [241, 60], [236, 78]]);
  shape(ctx, "#ffffff", [[231, 60], [231, 38], [236, 26], [241, 38], [241, 60]]);
  shape(ctx, "#d9a35c", [[0, h * 0.62], [90, h * 0.58], [190, h * 0.63], [W, h * 0.59], [W, h], [0, h]]);
  shape(ctx, "#3f8fb5", [[120, h * 0.615], [150, h * 0.615], [128, h * 0.72], [206, h * 0.84], [150, h], [40, h], [110, h * 0.85], [84, h * 0.72]]);
  ctx.strokeStyle = "#7d6a2e";
  ctx.lineWidth = 2.5;
  for (const [x, y] of [[24, 0.76], [52, 0.86], [232, 0.76], [270, 0.88], [212, 0.95]]) {
    for (const d of [-6, 0, 6]) {
      ctx.beginPath();
      ctx.moveTo(x, h * y);
      ctx.lineTo(x + d, h * y - 15);
      ctx.stroke();
    }
  }
  ctx.font = `800 31px ${f.display}`;
  ctx.lineJoin = "round";
  ctx.strokeStyle = "#7a2d1d";
  ctx.lineWidth = 7;
  ctx.strokeText("KYZYLORDA", 150, h - 32, 270);
  ctx.fillStyle = "#fff6e6";
  ctx.fillText("KYZYLORDA", 150, h - 32, 270);
};

/** A rider, a low sun and nobody around. */
export const western: Picture = (ctx, h, f) => {
  fill(ctx, h, "#b3201c");
  disc(ctx, "#f3dcae", 150, 178, 96);
  shape(ctx, "#7c1512", [[0, 262], [60, 214], [104, 214], [124, 256], [200, 262], [226, 196], [276, 196], [W, 236], [W, 300], [0, 300]]);
  shape(ctx, "#170b0b", [[0, 292], [90, 268], [210, 266], [W, 286], [W, h], [0, h]]);
  const ink = "#170b0b";
  // Horse, walking left
  disc(ctx, ink, 156, 222, 38, 17);
  shape(ctx, ink, [[126, 226], [102, 180], [118, 174], [146, 210]]);
  shape(ctx, ink, [[116, 172], [86, 192], [92, 202], [120, 190]]);
  shape(ctx, ink, [[108, 176], [110, 164], [117, 175]]);
  for (const [x, foot] of [[130, 122], [142, 146], [178, 172], [188, 196]]) {
    shape(ctx, ink, [[x - 6, 226], [x + 6, 226], [foot + 4, 274], [foot - 3, 274]]);
  }
  shape(ctx, ink, [[190, 212], [212, 226], [208, 256], [198, 230]]);
  // Rider
  shape(ctx, ink, [[146, 212], [150, 166], [170, 166], [174, 212]]);
  shape(ctx, ink, [[150, 206], [166, 206], [158, 246], [148, 246]]);
  shape(ctx, ink, [[152, 172], [158, 180], [130, 200], [126, 194]]);
  disc(ctx, ink, 160, 156, 9);
  disc(ctx, ink, 160, 150, 21, 4);
  shape(ctx, ink, [[150, 150], [153, 136], [167, 136], [170, 150]]);
  text(ctx, `800 34px ${f.display}`, "#f3dcae", "WEST OF", 150, h - 82);
  text(ctx, `800 40px ${f.display}`, "#f3dcae", "ALMATY", 150, h - 38);
};

/**
 * Places with a pin on the map. Close neighbours are nudged apart by a degree
 * or three so both pins show. `tag` is the side the name goes to and how far
 * down it starts.
 */
export const places: {
  name: string;
  lat: number;
  lon: number;
  color: string;
  tag: [side: 1 | -1, top: number];
}[] = [
  { name: "Almaty", lat: HOME.lat, lon: HOME.lon, color: "#e6f86b", tag: [1, 2] },
  { name: "Kyzylorda", lat: 44.85, lon: 65.5, color: "#ff8e03", tag: [1, -21] },
  { name: "Istanbul", lat: 41.5, lon: 28, color: "#d0312d", tag: [-1, -20] },
  { name: "Cappadocia", lat: 38, lon: 35, color: "#d0312d", tag: [1, 10] },
  { name: "New York", lat: 42, lon: -72.5, color: "#d0312d", tag: [1, -12] },
  { name: "New Jersey", lat: 38.8, lon: -76.5, color: "#d0312d", tag: [1, -1] },
  { name: "Miami", lat: 25.8, lon: -80.2, color: "#d0312d", tag: [1, 2] },
  { name: "San Francisco", lat: 38.2, lon: -123, color: "#d0312d", tag: [1, -29] },
  { name: "Los Angeles", lat: 33.6, lon: -118, color: "#d0312d", tag: [-1, 3] },
];

const EDGE = 0.035; // printed border, as a share of the map's width
const mercator = (lat: number) => Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360));
const TOP = mercator(78);
const BOTTOM = mercator(-56);

/** Where a point lies on a map `w`×`h`, from its top left corner. */
export function onMap(lat: number, lon: number, w: number, h: number) {
  const e = EDGE * w;
  return [
    e + ((lon + 180) / 360) * (w - e * 2),
    e + ((TOP - mercator(lat)) / (TOP - BOTTOM)) * (h - e * 2),
  ] as const;
}

/** The land mask is coarse; blending its cells gives smooth coasts. */
function landness(lat: number, lon: number) {
  const cell = 360 / 128;
  const u = (lon + 180) / cell - 0.5;
  const v = (90 - lat) / cell - 0.5;
  const c = Math.floor(u);
  const r = Math.floor(v);
  const cellAt = (row: number, col: number) =>
    isLand(90 - (row + 0.5) * cell, ((((col + 0.5) * cell) % 360) + 360) % 360 - 180) ? 1 : 0;
  const fx = u - c;
  const fy = v - r;
  return (
    (cellAt(r, c) * (1 - fx) + cellAt(r, c + 1) * fx) * (1 - fy) +
    (cellAt(r + 1, c) * (1 - fx) + cellAt(r + 1, c + 1) * fx) * fy
  );
}

/** Antique tints, one per continent. */
function tint(lat: number, lon: number) {
  if (lon < -25) return lat > 12 ? [226, 178, 120] : [190, 186, 120];
  if (lon < 60 && lat > 36) return [206, 143, 120];
  if (lon < 52 && lat < 36 && !(lon > 35 && lat > 12)) return [221, 194, 124];
  if (lat < -10 && lon > 110) return [211, 155, 128];
  return [172, 184, 134];
}

/** An old wall map, the kind that hangs in a pub. Pins are added in 3D. */
export const world: Picture = (ctx, h) => {
  fill(ctx, h, "#e9d5a5");
  const e = EDGE * W;
  // Sea, land and coastlines, pixel by pixel
  const px = 940;
  const py = Math.round((px * (h - e * 2)) / (W - e * 2));
  const plate = document.createElement("canvas");
  plate.width = px;
  plate.height = py;
  const c = plate.getContext("2d")!;
  const image = c.createImageData(px, py);
  for (let y = 0; y < py; y++) {
    const m = TOP - ((y + 0.5) / py) * (TOP - BOTTOM);
    const lat = (Math.atan(Math.exp(m)) * 360) / Math.PI - 90;
    for (let x = 0; x < px; x++) {
      const lon = ((x + 0.5) / px) * 360 - 180;
      const l = landness(lat, lon);
      let rgb = [176, 199, 184];
      if (l > 0.56) rgb = tint(lat, lon);
      else if (l > 0.46) rgb = [94, 66, 40];
      else if (l > 0.3) rgb = [150, 180, 168];
      // paper grain
      const grain = ((x * 7919 + y * 104729) % 13) - 6;
      const i = (y * px + x) * 4;
      for (let k = 0; k < 3; k++) image.data[i + k] = rgb[k] + grain;
      image.data[i + 3] = 255;
    }
  }
  c.putImageData(image, 0, 0);
  ctx.drawImage(plate, e, e, W - e * 2, h - e * 2);

  // Graticule
  const ink = "#5e4228";
  ctx.strokeStyle = "rgba(94,66,40,.28)";
  ctx.lineWidth = 0.5;
  for (let lon = -150; lon < 180; lon += 30) {
    const [x] = onMap(0, lon, W, h);
    ctx.beginPath();
    ctx.moveTo(x, e);
    ctx.lineTo(x, h - e);
    ctx.stroke();
  }
  for (const lat of [66.5, 45, 23.4, 0, -23.4, -45]) {
    const [, y] = onMap(lat, 0, W, h);
    ctx.beginPath();
    ctx.moveTo(e, y);
    ctx.lineTo(W - e, y);
    ctx.stroke();
  }

  // Oceans
  ctx.textAlign = "center";
  const sea = (s: string, lat: number, lon: number, size: number) => {
    const [x, y] = onMap(lat, lon, W, h);
    text(ctx, `italic ${size}px Georgia, serif`, "#4f6f68", s, x, y);
  };
  sea("Pacific", -8, -138, 9);
  sea("Ocean", -20, -138, 9);
  sea("Atlantic", 6, -34, 7);
  sea("Ocean", -4, -31, 7);
  sea("Indian Ocean", -30, 80, 7);

  // Compass rose
  const [rx, ry] = onMap(-40, -112, W, h);
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    const r = i % 2 ? 7 : 13;
    const at = (angle: number, d: number) => [rx + Math.sin(angle) * d, ry - Math.cos(angle) * d];
    shape(ctx, ink, [[rx, ry], at(a, r), at(a + 0.4, 3.4)]);
    shape(ctx, "#f4e6c2", [[rx, ry], at(a, r), at(a - 0.4, 3.4)]);
  }
  text(ctx, "bold 6px Georgia, serif", ink, "N", rx, ry - 17);

  // Title plate
  const [tx, ty] = onMap(-47, 5, W, h);
  ctx.fillStyle = "#f4e6c2";
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(tx - 53, ty - 9, 106, 18, 4);
  ctx.fill();
  ctx.stroke();
  text(ctx, "bold 9px Georgia, serif", ink, "THE WORLD SO FAR", tx, ty + 0.5);

  // Border like a ruler, folds, and an aged edge
  ctx.strokeStyle = ink;
  ctx.strokeRect(e, e, W - e * 2, h - e * 2);
  ctx.strokeRect(e - 4, e - 4, W - e * 2 + 8, h - e * 2 + 8);
  ctx.fillStyle = ink;
  for (let i = 0; i < 24; i += 2) {
    const step = (W - e * 2) / 24;
    ctx.fillRect(e + i * step, e - 4, step, 4);
    ctx.fillRect(e + i * step, h - e, step, 4);
  }
  for (let i = 0; i < 12; i += 2) {
    const step = (h - e * 2) / 12;
    ctx.fillRect(e - 4, e + i * step, 4, step);
    ctx.fillRect(W - e, e + i * step, 4, step);
  }
  for (const x of [W / 4, W / 2, (W * 3) / 4]) {
    ctx.fillStyle = "rgba(255,248,220,.35)";
    ctx.fillRect(x, 0, 0.8, h);
    ctx.fillStyle = "rgba(94,66,40,.22)";
    ctx.fillRect(x + 0.8, 0, 0.8, h);
  }
  const age = ctx.createRadialGradient(W / 2, h / 2, h * 0.45, W / 2, h / 2, W * 0.62);
  age.addColorStop(0, "rgba(120,72,20,0)");
  age.addColorStop(1, "rgba(120,72,20,.38)");
  ctx.fillStyle = age;
  ctx.fillRect(0, 0, W, h);

  // Name tags; the pins stand on top
  ctx.font = "bold 7.5px Georgia, serif";
  for (const { name, lat, lon, tag } of places) {
    const [x, y] = onMap(lat, lon, W, h);
    const w = ctx.measureText(name).width + 6;
    const left = tag[0] > 0 ? x + 5 : x - 5 - w;
    const top = y + tag[1];
    ctx.fillStyle = "#fffaf0";
    ctx.strokeStyle = ink;
    ctx.lineWidth = 0.6;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(tag[0] > 0 ? left + 3 : left + w - 3, top + 5);
    ctx.stroke();
    ctx.fillRect(left, top, w, 10);
    ctx.strokeRect(left, top, w, 10);
    ctx.fillStyle = "#17171a";
    ctx.fillText(name, left + w / 2, top + 5.4);
  }
};

/** One end of a football scarf, blue and claret. */
export const scarf: Picture = (ctx, h, f) => {
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = i % 2 ? "#a50044" : "#154284";
    ctx.fillRect(i * 60, 0, 60, h);
  }
  ctx.fillStyle = "#edbb00";
  for (const y of [h - 70, h - 40]) ctx.fillRect(0, y, W, 14);
  ctx.save();
  ctx.translate(W / 2, h * 0.47);
  ctx.rotate(-Math.PI / 2);
  ctx.font = `800 190px ${f.display}`;
  ctx.lineJoin = "round";
  ctx.strokeStyle = "#0d2a57";
  ctx.lineWidth = 34;
  ctx.strokeText("BARÇA", 0, 8, h * 0.74);
  ctx.fillStyle = "#edbb00";
  ctx.fillText("BARÇA", 0, 8, h * 0.74);
  ctx.restore();
};

export const race: Picture = (ctx, h, f) => {
  fill(ctx, h, "#ffffff");
  fill2(ctx, "#e5532d", 0, 50);
  text(ctx, `800 24px ${f.display}`, "#fff", "ALMATY", 150, 27);
  text(ctx, `800 100px ${f.display}`, "#17171a", "402", 150, h / 2 + 22);
  text(ctx, `17px ${f.mono}`, "#6b6860", "S. MADIYEV", 150, h - 20);
  for (const [px, py] of [[14, 14], [286, 14], [14, h - 14], [286, h - 14]]) disc(ctx, "#8b8b93", px, py, 5);
};

export const diploma: Picture = (ctx, h, f) => {
  fill(ctx, h, "#fbf6e6");
  ctx.strokeStyle = "#b99a4b";
  ctx.lineWidth = 3;
  ctx.strokeRect(12, 12, W - 24, h - 24);
  text(ctx, `800 21px ${f.display}`, "#1d2b53", "DIPLOMA", 150, 48);
  text(ctx, `11px ${f.mono}`, "#1d2b53", "Suleyman Demirel University", 150, 76);
  text(ctx, `800 16px ${f.display}`, "#17171a", "Syrkhan Madiyev", 150, 108);
  text(ctx, `11px ${f.mono}`, "#6b6860", "Information Systems, 2025", 150, 134);
  disc(ctx, "#c4312b", 246, h - 42, 17);
  disc(ctx, "#e2675f", 246, h - 42, 11);
  ctx.fillStyle = "#6b6860";
  ctx.fillRect(40, h - 38, 90, 1.5);
};
