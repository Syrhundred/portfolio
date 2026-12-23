"use client";

import { setTheme, type Theme } from "@/lib/theme";
import { useTheme } from "@/lib/useTheme";

/**
 * LIGHT | DARK in the footer. Until a visitor picks one the site follows the
 * system setting; the pick is stored and applied before paint by the script
 * in the root layout.
 */
export function ThemeToggle({
  label,
  names,
}: {
  label: string;
  names: Record<Theme, string>;
}) {
  const active = useTheme();

  return (
    <div role="group" aria-label={label} className="-mx-2.5 flex">
      {(["light", "dark"] as const).map((theme) => (
        <button
          key={theme}
          type="button"
          aria-pressed={active === theme}
          onClick={() => setTheme(theme)}
          className={`flex h-11 min-w-11 cursor-pointer items-center justify-center px-2.5 ${
            active === theme
              ? "text-ink underline underline-offset-4"
              : "transition-colors hover:text-ink"
          }`}
        >
          {names[theme]}
        </button>
      ))}
    </div>
  );
}

/** The same switch as one icon in the top bar. `names` say what a click does. */
export function ThemeButton({ names }: { names: Record<Theme, string> }) {
  const theme = useTheme();
  const next = theme === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(next)}
      aria-label={names[next]}
      title={names[next]}
      className="hidden min-w-11 cursor-pointer items-center justify-center transition-colors hover:text-ink sm:flex"
    >
      <svg aria-hidden viewBox="0 0 18 18" className="size-[18px] fill-none stroke-current stroke-[1.5]">
        {theme === "dark" ? (
          <>
            <circle cx="9" cy="9" r="3.4" />
            <path d="M9 1v2M9 15v2M1 9h2M15 9h2M3.3 3.3l1.5 1.5M13.2 13.2l1.5 1.5M3.3 14.7l1.5-1.5M13.2 4.8l1.5-1.5" />
          </>
        ) : (
          <path d="M15.5 11A7 7 0 0 1 7 2.5a7 7 0 1 0 8.5 8.5Z" />
        )}
      </svg>
    </button>
  );
}
