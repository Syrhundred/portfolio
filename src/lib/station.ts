import type { ProjectId } from "@/data/projects";
import type { CaseSlug } from "@/data/work";

/** Where the camera can be: every page (or project section) has its object. */
export type Station = "home" | "about" | CaseSlug | ProjectId;

/*
 * The one link between the pages and the 3D desk. Pages announce where they
 * are (`StationMark`, `StationSection`); the desk listens. Kept outside React
 * so that scrolling through sections re-renders nothing.
 */
let current: Station = "home";
const moves = new Set<(station: Station) => void>();
const hops = new Set<(station: Station) => void>();

export const getStation = () => current;

export function setStation(station: Station) {
  if (station === current) return;
  current = station;
  moves.forEach((l) => l(station));
}

/** A link to `station` is being pointed at: its object gives a little hop. */
export function hintStation(station: Station) {
  hops.forEach((l) => l(station));
}

const listen = (set: Set<(s: Station) => void>) => (l: (s: Station) => void) => {
  set.add(l);
  return () => {
    set.delete(l);
  };
};
export const onStation = listen(moves);
export const onHint = listen(hops);
