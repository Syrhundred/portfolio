import { useSyncExternalStore } from "react";
import { currentTheme, type Theme } from "@/lib/theme";

function subscribe(onChange: () => void) {
  const media = matchMedia("(prefers-color-scheme: dark)");
  media.addEventListener("change", onChange);
  window.addEventListener("themechange", onChange);
  return () => {
    media.removeEventListener("change", onChange);
    window.removeEventListener("themechange", onChange);
  };
}

/**
 * The theme in effect, live. `null` during server rendering and hydration, so
 * markup matches; client components only.
 */
export function useTheme(): Theme | null {
  return useSyncExternalStore(subscribe, currentTheme, () => null);
}
