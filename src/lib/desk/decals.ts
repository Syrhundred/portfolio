import {
  CanvasTexture,
  Mesh,
  MeshBasicMaterial,
  PlaneGeometry,
  SRGBColorSpace,
} from "three";

/* Everything printed or stuck on the computer, drawn with canvas 2D. */

type Ctx = CanvasRenderingContext2D;

/** A flat picture lying just above a surface, drawn in a 200-unit wide space. */
export function decal(
  width: number,
  height: number,
  draw: (ctx: Ctx, w: number, h: number) => void,
) {
  const canvas = document.createElement("canvas");
  const scale = 1.28;
  const h = (200 * height) / width;
  canvas.width = 200 * scale;
  canvas.height = Math.round(h * scale);
  const ctx = canvas.getContext("2d")!;
  ctx.scale(scale, scale);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  draw(ctx, 200, h);
  const map = new CanvasTexture(canvas);
  map.colorSpace = SRGBColorSpace;
  map.anisotropy = 8;
  const material = new MeshBasicMaterial({
    map,
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
  });
  const mesh = new Mesh(new PlaneGeometry(width, height), material);
  mesh.raycast = () => {};
  return mesh;
}

const circle = (ctx: Ctx, x: number, y: number, r: number) => {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
};

/** Fills the current path as a die-cut sticker: hairline, white edge, colour. */
function cut(ctx: Ctx, fill: string) {
  ctx.lineJoin = "round";
  ctx.strokeStyle = "#8a8a8a";
  ctx.lineWidth = 26;
  ctx.stroke();
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 20;
  ctx.stroke();
  ctx.fillStyle = fill;
  ctx.fill();
}

export function stickers(display: string) {
  return {
    typescript: decal(0.52, 0.52, (ctx) => {
      ctx.beginPath();
      ctx.roundRect(20, 20, 160, 160, 14);
      cut(ctx, "#3178c6");
      ctx.fillStyle = "#fff";
      ctx.font = `800 78px ${display}`;
      ctx.fillText("TS", 104, 132);
    }),
    react: decal(0.8, 0.8, (ctx) => {
      circle(ctx, 100, 100, 82);
      cut(ctx, "#20232a");
      ctx.strokeStyle = ctx.fillStyle = "#61dafb";
      ctx.lineWidth = 8;
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.ellipse(100, 100, 64, 25, (i * Math.PI) / 3, 0, Math.PI * 2);
        ctx.stroke();
      }
      circle(ctx, 100, 100, 12);
      ctx.fill();
    }),
    rust: decal(0.76, 0.76, (ctx) => {
      ctx.beginPath();
      const teeth = 16;
      for (let i = 0; i < teeth * 2; i++) {
        const r = i % 2 ? 70 : 84;
        const a = (i * Math.PI) / teeth;
        ctx.lineTo(100 + r * Math.cos(a), 100 + r * Math.sin(a));
      }
      ctx.closePath();
      cut(ctx, "#ce422b");
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 7;
      circle(ctx, 100, 100, 55);
      ctx.stroke();
      ctx.fillStyle = "#fff";
      ctx.font = `800 66px ${display}`;
      ctx.fillText("R", 102, 104);
    }),
    next: decal(0.66, 0.66, (ctx) => {
      circle(ctx, 100, 100, 82);
      cut(ctx, "#111");
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 15;
      ctx.lineJoin = "miter";
      ctx.beginPath();
      ctx.moveTo(72, 138);
      ctx.lineTo(72, 66);
      ctx.lineTo(136, 148);
      ctx.moveTo(129, 62);
      ctx.lineTo(129, 112);
      ctx.stroke();
    }),
    tauri: decal(0.74, 0.74, (ctx) => {
      circle(ctx, 100, 100, 82);
      cut(ctx, "#24282f");
      ctx.lineWidth = 15;
      ctx.strokeStyle = "#ffc131";
      circle(ctx, 117, 80, 33);
      ctx.stroke();
      ctx.strokeStyle = "#24c8db";
      circle(ctx, 83, 120, 33);
      ctx.stroke();
      ctx.fillStyle = "#ffc131";
      circle(ctx, 117, 80, 9);
      ctx.fill();
      ctx.fillStyle = "#24c8db";
      circle(ctx, 83, 120, 9);
      ctx.fill();
    }),
  };
}
