import { CanvasTexture, SRGBColorSpace } from "three";
import { HOME } from "@/data/earth";
import { makeGlobe } from "@/lib/globe";

const W = 800;
const H = 560;
const COLS = 44;
const ROWS = 24;
const FONT = 19.5; // px; the globe is ROWS × 1.1em tall
const MAX_TYPED = 16;

/** What the CRT shows: the globe, Almaty's time, and whatever is typed. */
export function createScreen(fontFamily: string) {
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d")!;
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;

  const css = getComputedStyle(document.documentElement);
  const lit = css.getPropertyValue("--marker").trim();
  const red = css.getPropertyValue("--pin").trim();
  const globe = makeGlobe(COLS, ROWS);
  const clock = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Almaty",
  });
  let typed = "";

  const left = (W - COLS * FONT * 0.6) / 2;
  const top = (H - ROWS * FONT * 1.1) / 2;

  function layer(text: string, color: string, alpha: number) {
    ctx.fillStyle = color;
    ctx.globalAlpha = alpha;
    text.split("\n").forEach((row, r) => {
      if (row.trim()) ctx.fillText(row, left, top + r * FONT * 1.1);
    });
    ctx.globalAlpha = 1;
  }

  return {
    texture,
    type(key: string) {
      if (key === "Backspace") typed = typed.slice(0, -1);
      else if (key === "Enter" || key === "Escape") typed = "";
      else typed = (typed + key.toUpperCase()).slice(-MAX_TYPED);
    },
    draw(center: number, cursor: boolean) {
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "#14160f";
      ctx.beginPath();
      ctx.roundRect(0, 0, W, H, 70);
      ctx.fill();

      ctx.textBaseline = "top";
      ctx.font = `${FONT}px ${fontFamily}`;
      const { land, sea, pin } = globe(center, true);
      layer(sea, lit, 0.34);
      // a glow behind the land keeps the continents readable at small sizes
      layer(land.replace(/[^\s]/g, "█"), lit, 0.3);
      layer(land, lit, 1);
      layer(pin, red, 1);

      ctx.font = `44px ${fontFamily}`;
      ctx.fillStyle = lit;
      ctx.fillText(HOME.name.toUpperCase(), 44, 38);
      ctx.textAlign = "right";
      ctx.fillText(clock.format(new Date()), W - 44, 38);
      ctx.textAlign = "left";

      const line = `>${typed}${cursor ? "█" : " "}`;
      if (typed) {
        ctx.fillStyle = "#14160f";
        ctx.fillRect(30, H - 96, ctx.measureText(line).width + 28, 62);
        ctx.fillStyle = lit;
      }
      ctx.fillText(line, 44, H - 86);

      // scanlines, and a glare across the top left corner
      ctx.fillStyle = "rgba(0,0,0,0.16)";
      for (let y = 0; y < H; y += 8) ctx.fillRect(0, y, W, 3);
      ctx.globalCompositeOperation = "source-atop";
      ctx.fillStyle = "rgba(255,255,255,0.07)";
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(420, 0);
      ctx.lineTo(130, H);
      ctx.lineTo(0, H);
      ctx.fill();
      ctx.globalCompositeOperation = "source-over";
      texture.needsUpdate = true;
    },
  };
}
