import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { cacheLife } from "next/cache";
import { ImageResponse } from "next/og";
import { HOME } from "@/data/earth";
import { site } from "@/data/site";
import { frame, HOME_LON } from "@/lib/globe";

/** Open Graph card size and type, re-exported by every opengraph-image route. */
export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const fonts = Promise.all(
  ["IBMPlexMono-Regular.ttf", "IBMPlexMono-Bold.ttf"].map((file) =>
    readFile(join(process.cwd(), "src/assets/fonts", file)),
  ),
);

const INK = "#111111";
const MUTED = "#9a9a9a";
const SEA = "#c4c4c4";
const PIN = "#e5484d";

/**
 * The link-preview card: the ASCII globe (Kazakhstan facing) on the left, a
 * title block on the right, the site's address at the bottom.
 */
export async function ogImage(card: Card) {
  return new Response(await render(card), {
    headers: { "Content-Type": ogContentType },
  });
}

type Card = { eyebrow: string; title: string; lines: string[] };

/**
 * The PNG itself. Cached because it reads the fonts from disk: with Cache
 * Components an uncached file read may end prerendering, which left a random
 * card to be drawn on request.
 */
async function render({ eyebrow, title, lines }: Card): Promise<ArrayBuffer> {
  "use cache";
  cacheLife("max");
  const [regular, bold] = await fonts;
  const globe = frame(HOME_LON);
  // The static Plex TTF has no "●"; the pin reads as (@) here.
  const { land, sea } = globe;
  const pin = globe.pin.replace("●", "@");
  const layer = {
    position: "absolute" as const,
    top: 0,
    left: 0,
    fontSize: 11.5,
    lineHeight: "12.65px",
    whiteSpace: "pre" as const,
    letterSpacing: 0,
  };

  const image = new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          background: "#ffffff",
          fontFamily: "Plex",
          color: INK,
          padding: "0 64px 0 40px",
          letterSpacing: 1,
        }}
      >
        <div style={{ position: "relative", display: "flex", width: 552, height: 557 }}>
          <div style={{ ...layer, color: SEA }}>{sea}</div>
          <div style={{ ...layer, color: INK }}>{land}</div>
          <div style={{ ...layer, color: PIN, fontWeight: 700 }}>{pin}</div>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            flex: 1,
            marginLeft: 48,
            height: 557,
            justifyContent: "center",
          }}
        >
          <div style={{ fontSize: 22, color: MUTED }}>{eyebrow}</div>
          <div style={{ fontSize: 50, fontWeight: 700, lineHeight: 1.1, marginTop: 18 }}>
            {title}
          </div>
          {lines.map((line) => (
            <div key={line} style={{ fontSize: 24, marginTop: 16, lineHeight: 1.3 }}>
              {line}
            </div>
          ))}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              fontSize: 18,
              color: MUTED,
              marginTop: 48,
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: 5,
                background: PIN,
                marginRight: 12,
              }}
            />
            {HOME.name} · {site.url.replace("https://", "").toUpperCase()}
          </div>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Plex", data: regular, weight: 400, style: "normal" },
        { name: "Plex", data: bold, weight: 700, style: "normal" },
      ],
    },
  );
  return image.arrayBuffer();
}
