"use client";

import { Fragment } from "react";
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
    <div role="group" aria-label={label} className="whitespace-pre">
      {(["light", "dark"] as const).map((theme, i) => (
        <Fragment key={theme}>
          {i > 0 && "  |  "}
          <button
            type="button"
            aria-pressed={active === theme}
            onClick={() => setTheme(theme)}
            className={`cursor-pointer ${
              active === theme ? "text-ink" : "transition-colors hover:text-ink"
            }`}
          >
            {names[theme]}
          </button>
        </Fragment>
      ))}
    </div>
  );
}
