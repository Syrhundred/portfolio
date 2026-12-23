/* "Has this visitor spun the desk yet?", kept across visits so the hint
   only teaches once. The server answers "yes": no hint in the HTML, it fades
   in after hydration for first-timers. */
const SPUN_KEY = "globe-spun";
const SPUN_EVENT = "globespun";
export function onSpun(cb: () => void) {
  window.addEventListener(SPUN_EVENT, cb);
  return () => window.removeEventListener(SPUN_EVENT, cb);
}
let spunNow = false; // covers browsers where storage is unavailable
export function hasSpun() {
  if (spunNow) return true;
  try {
    return localStorage.getItem(SPUN_KEY) === "1";
  } catch {
    return false;
  }
}
export function markSpun() {
  spunNow = true;
  try {
    localStorage.setItem(SPUN_KEY, "1");
  } catch {
    // storage unavailable: the hint stays hidden until the next page load
  }
  window.dispatchEvent(new Event(SPUN_EVENT));
}
