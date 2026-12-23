"use client";

import { usePathname, useRouter } from "next/navigation";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { stripLocale, withLocale, type Locale } from "@/i18n/config";
import { fill } from "@/i18n/format";
import { setTheme, type Theme } from "@/lib/theme";

/**
 * What a palette row does. Built on the server (see Footer), so it is plain
 * data: hrefs are already localized, except `locale`, which needs the current
 * path and is resolved here.
 */
export type PaletteAction =
  | { kind: "go"; href: string }
  | { kind: "open"; href: string }
  | { kind: "copy"; value: string }
  | { kind: "theme"; theme: Theme }
  | { kind: "locale"; locale: Locale };

export type PaletteItem = {
  id: string;
  group: string;
  label: string;
  /** Shown muted on the right; also searched. */
  detail?: string;
  /** Extra search terms, e.g. the English name on a Russian page. */
  keywords?: string;
  action: PaletteAction;
};

type Text = {
  label: string;
  open: string;
  placeholder: string;
  empty: string;
  hint: string;
  nudge: string;
  copied: string;
};

const NUDGE_KEY = "palette-nudged";
const NUDGE_AFTER_MS = 6000;
const NUDGE_FOR_MS = 7000;

const noop = () => () => {};
const shortcut = () =>
  /Mac|iPhone|iPad/.test(navigator.platform) ? "⌘K" : "CTRL K";

/**
 * ⌘K / Ctrl+K (or the footer button, shown where there is a mouse) opens a searchable list of every page,
 * case study, project and site action. A native <dialog>: focus is trapped,
 * Esc closes it, and the rest of the page is inert while it is open.
 */
export function CommandPalette({ items, text }: { items: PaletteItem[]; text: Text }) {
  const router = useRouter();
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState<string | null>(null);
  const keys = useSyncExternalStore(noop, shortcut, () => "⌘K");
  const [nudge, setNudge] = useState(false);

  const results = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return items;
    return items.filter((item) => {
      const hay = `${item.label} ${item.detail ?? ""} ${item.group} ${item.keywords ?? ""}`.toLowerCase();
      return words.every((w) => hay.includes(w));
    });
  }, [items, query]);
  const current = Math.min(active, results.length - 1);

  function show() {
    setNudge(false);
    setQuery("");
    setActive(0);
    setCopied(null);
    dialog.current?.showModal();
  }
  const hide = () => dialog.current?.close();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialog.current?.open) hide();
        else show();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Once per visitor, on devices with a keyboard and mouse: a few seconds in,
  // a small toast mentions the shortcut, then goes away on its own.
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    try {
      if (localStorage.getItem(NUDGE_KEY)) return;
    } catch {
      return;
    }
    let hideId: ReturnType<typeof setTimeout> | undefined;
    const showId = setTimeout(() => {
      if (dialog.current?.open) return;
      try {
        localStorage.setItem(NUDGE_KEY, "1");
      } catch {}
      setNudge(true);
      hideId = setTimeout(() => setNudge(false), NUDGE_FOR_MS);
    }, NUDGE_AFTER_MS);
    return () => {
      clearTimeout(showId);
      clearTimeout(hideId);
    };
  }, []);

  // Keep the highlighted row in view while moving with the arrow keys.
  useEffect(() => {
    list.current
      ?.querySelector('[aria-selected="true"]')
      ?.scrollIntoView({ block: "nearest" });
  }, [current]);

  function run(item: PaletteItem) {
    const { action } = item;
    switch (action.kind) {
      case "go":
        hide();
        router.push(action.href);
        return;
      case "open":
        hide();
        window.open(action.href, "_blank", "noopener,noreferrer");
        return;
      case "theme":
        setTheme(action.theme);
        hide();
        return;
      case "locale":
        hide();
        router.push(withLocale(action.locale, stripLocale(pathname)));
        return;
      case "copy":
        navigator.clipboard?.writeText(action.value).then(() => {
          setCopied(item.id);
          setTimeout(hide, 700);
        });
        return;
    }
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const step = e.key === "ArrowDown" ? 1 : -1;
      setActive((current + step + results.length) % Math.max(results.length, 1));
    } else if (e.key === "Enter" && results[current]) {
      e.preventDefault();
      run(results[current]);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={show}
        aria-haspopup="dialog"
        className="hidden h-11 cursor-pointer items-center gap-2 transition-colors hover:text-ink pointer-fine:flex"
      >
        {text.open} <kbd className="font-[inherit]">{keys}</kbd>
      </button>

      <button
        type="button"
        onClick={show}
        aria-hidden={!nudge}
        tabIndex={nudge ? 0 : -1}
        className={`fixed bottom-6 left-1/2 z-10 -translate-x-1/2 cursor-pointer border border-ink bg-paper px-3.5 py-2.5 font-mono text-[13px] tracking-[0.5px] whitespace-nowrap text-ink shadow-[0_6px_20px_-8px_rgb(0_0_0/0.35)] transition-[opacity,translate] duration-300 ${
          nudge ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0"
        }`}
      >
        {fill(text.nudge, { keys })}
      </button>

      <dialog
        ref={dialog}
        aria-label={text.label}
        // a click on the backdrop lands on the <dialog> itself
        onClick={(e) => e.target === e.currentTarget && hide()}
        className="mx-auto mt-[12vh] w-[min(460px,calc(100vw-40px))] border text-left border-ink bg-paper p-0 font-mono text-[13px] leading-[1.4] tracking-[0.6px] text-ink transition-[opacity,translate] duration-150 backdrop:bg-black/35 starting:open:translate-y-1 starting:open:opacity-0"
      >
        <input
          autoFocus
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
          }}
          onKeyDown={onKeyDown}
          placeholder={text.placeholder}
          role="combobox"
          aria-expanded="true"
          aria-controls="palette-list"
          aria-activedescendant={results[current] ? `palette-${results[current].id}` : undefined}
          aria-autocomplete="list"
          spellCheck={false}
          className="w-full border-b border-line bg-transparent px-4 py-3.5 uppercase outline-none placeholder:text-muted"
        />
        <ul
          ref={list}
          id="palette-list"
          role="listbox"
          aria-label={text.label}
          className="max-h-[min(52vh,420px)] overflow-y-auto py-1.5"
        >
          {results.length === 0 && (
            <li className="px-4 py-3 text-muted">{text.empty}</li>
          )}
          {results.map((item, i) => (
            <li key={item.id} role="presentation">
              {item.group !== results[i - 1]?.group && (
                <p aria-hidden className="px-4 pt-2.5 pb-1 text-[13px] tracking-[0.5px] text-muted">
                  {item.group}
                </p>
              )}
              <div
                id={`palette-${item.id}`}
                role="option"
                aria-selected={i === current}
                onMouseMove={() => i !== current && setActive(i)}
                onClick={() => run(item)}
                className={`flex cursor-pointer items-baseline justify-between gap-4 px-4 py-2 ${
                  i === current ? "bg-ink text-paper" : ""
                }`}
              >
                <span>{copied === item.id ? `${text.copied} ✓` : item.label}</span>
                {item.detail && (
                  <span
                    className={`truncate text-[13px] tracking-[0.5px] ${
                      i === current ? "text-paper/70" : "text-muted"
                    }`}
                  >
                    {item.detail}
                  </span>
                )}
              </div>
            </li>
          ))}
        </ul>
        <p className="border-t border-line px-4 py-2.5 text-[13px] tracking-[0.4px] text-muted">
          {text.hint}
        </p>
      </dialog>
    </>
  );
}
