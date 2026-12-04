export type Theme = "light" | "dark";

const KEY = "theme";

/**
 * Inlined into <head> by the root layout: applies a stored choice before the
 * first paint, so a dark-theme visitor never sees a white flash.
 */
export const themeScript = `try{var t=localStorage.getItem("${KEY}");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

/**
 * Applies a stored pick if the head script did not run: a page React renders
 * entirely on the client (the 404) gets its <html> from React, and React does
 * not execute inline scripts it renders.
 */
export function restoreTheme() {
  if (document.documentElement.dataset.theme) return;
  try {
    const t = localStorage.getItem(KEY);
    if (t === "light" || t === "dark") document.documentElement.dataset.theme = t;
  } catch {
    // storage unavailable: follow the system
  }
}

/** The theme in effect: an explicit pick, else the system preference. */
export function currentTheme(): Theme {
  const picked = document.documentElement.dataset.theme;
  if (picked === "light" || picked === "dark") return picked;
  return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function setTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(KEY, theme);
  } catch {
    // private mode: the choice just doesn't persist
  }
  window.dispatchEvent(new Event("themechange"));
}
