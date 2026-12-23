import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { cacheLife } from "next/cache";
import { ImageResponse } from "next/og";
import { site } from "@/data/site";
import type { CaseSlug } from "@/data/work";

/** Open Graph card size and type, re-exported by every opengraph-image route. */
export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const asset = (path: string) => readFile(join(process.cwd(), "src/assets", path));

const fonts = Promise.all(
  ["IBMPlexMono-Regular.ttf", "Unbounded-ExtraBold.ttf"].map((file) => asset(`fonts/${file}`)),
);

// The light theme's colours from globals.css.
const PAPER = "#f5f3ee";
const INK = "#111111";
const MUTED = "#6b6860";
const MARKER = "#e6f86b";

type Card = {
  /** The desk object on the right: a 600×630 screenshot in `src/assets/og`. */
  object: "about" | CaseSlug;
  eyebrow: string;
  title: string;
  lines: string[];
};

/** The link-preview card, laid out like the site: text left, desk right. */
export async function ogImage(card: Card) {
  return new Response(await render(card), {
    headers: { "Content-Type": ogContentType },
  });
}

/**
 * The PNG itself. Cached because it reads files from disk: with Cache
 * Components an uncached file read may end prerendering, which left a random
 * card to be drawn on request.
 */
async function render({ object, eyebrow, title, lines }: Card): Promise<ArrayBuffer> {
  "use cache";
  cacheLife("max");
  const [[mono, display], picture] = await Promise.all([fonts, asset(`og/${object}.png`)]);

  const image = new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: PAPER,
          color: INK,
          fontFamily: "Plex",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: 600,
            padding: "56px 40px 56px 56px",
          }}
        >
          <div style={{ fontSize: 22, color: MUTED }}>{eyebrow}</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{ fontFamily: "Unbounded", fontSize: 68, lineHeight: 1.05, letterSpacing: -2 }}
            >
              {title}
            </div>
            {lines.map((line, i) => (
              <div
                key={line}
                style={{
                  fontSize: i ? 22 : 27,
                  color: i ? MUTED : INK,
                  marginTop: i ? 14 : 28,
                  lineHeight: 1.35,
                }}
              >
                {line}
              </div>
            ))}
          </div>
          <div style={{ display: "flex" }}>
            <div style={{ background: MARKER, fontSize: 26, padding: "4px 12px" }}>
              {new URL(site.url).host}
            </div>
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element -- drawn by Satori */}
        <img
          alt=""
          width={600}
          height={630}
          style={{ borderLeft: `2px solid ${INK}` }}
          src={`data:image/png;base64,${picture.toString("base64")}`}
        />
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Plex", data: mono, weight: 400, style: "normal" },
        { name: "Unbounded", data: display, weight: 800, style: "normal" },
      ],
    },
  );
  return image.arrayBuffer();
}
