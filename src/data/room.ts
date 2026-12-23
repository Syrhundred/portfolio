/**
 * Personal things around the desk. Pointing at one shows its line from
 * `dict.room`; the models are in `src/lib/desk/things.ts` and `wall.ts`.
 */
export const roomThings = [
  "impala",
  "mug",
  "turntable",
  "cards",
  "figure",
  "statue",
  "gamepad",
  "window",
  "films",
  "concert",
  "hero",
  "kyzylorda",
  "western",
  "barca",
  "map",
  "race",
  "medals",
  "diploma",
] as const;

export type RoomThing = (typeof roomThings)[number];
