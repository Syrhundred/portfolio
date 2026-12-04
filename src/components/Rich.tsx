import { Marker } from "@/components/Marker";

/**
 * Dictionary text with key phrases marked as `*PHRASE*`; the marked parts are
 * rendered as `Marker`s (a highlighter stroke drawn in on first view).
 */
export function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/\*([^*]+)\*/).map((part, i) =>
        i % 2 === 1 ? (
          <Marker key={i} index={(i - 1) / 2}>
            {part}
          </Marker>
        ) : (
          part
        ),
      )}
    </>
  );
}
