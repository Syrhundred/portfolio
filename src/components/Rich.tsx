/**
 * Dictionary text with key phrases marked as `*PHRASE*`. The marked parts get
 * a highlighter stroke that is drawn in as the line scrolls into view (CSS
 * scroll-driven animation; static where unsupported or with reduced motion).
 */
export function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/\*([^*]+)\*/).map((part, i) =>
        i % 2 === 1 ? (
          <mark
            key={i}
            className="bg-transparent bg-linear-to-r from-marker to-marker bg-size-[100%_62%] bg-left-bottom bg-no-repeat text-ink [box-decoration-break:clone] motion-safe:animate-marker motion-safe:[animation-range:cover_4%_cover_22%] motion-safe:[animation-timeline:view()]"
          >
            {part}
          </mark>
        ) : (
          part
        ),
      )}
    </>
  );
}

/** The same text with the `*` marks removed, for keys and plain contexts. */
export const plain = (text: string) => text.replaceAll("*", "");
