"use client";

import { useEffect, useRef, useState } from "react";

const row = "flex min-h-14 items-center justify-between gap-4 border-t border-line active:bg-thumb";

/**
 * The last tab of the phone menu: every way to get in touch, in a sheet that
 * slides up from the bottom. A native <dialog>, like `CommandPalette`.
 */
export function ContactSheet({
  children,
  className,
  email,
  links,
  text,
}: {
  /** What the tab shows. */
  children: React.ReactNode;
  className: string;
  email: string;
  links: { label: string; href: string }[];
  text: { title: string; close: string; copy: string; copied: string };
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const hide = () => dialog.current?.close();
  const copy = () => {
    navigator.clipboard?.writeText(email).then(
      () => {
        setCopied(true);
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setCopied(false), 1600);
      },
      () => {},
    );
  };

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
        className={className}
      >
        {children}
      </button>
      <dialog
        ref={dialog}
        aria-label={text.title}
        // a tap on the backdrop lands on the <dialog> itself
        onClick={(e) => e.target === e.currentTarget && hide()}
        className="mt-auto mb-0 w-full max-w-none translate-y-full overscroll-contain border-t border-ink bg-paper p-0 text-left font-mono text-[15px] text-ink transition-[translate,overlay,display] transition-discrete duration-250 ease-out backdrop:bg-black/40 open:translate-y-0 motion-reduce:transition-none sm:mx-auto sm:max-w-[520px] sm:border-x starting:open:translate-y-full"
      >
        <div className="px-5 pt-2 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-[20px] tracking-[-0.01em]">{text.title}</h2>
            <button
              type="button"
              onClick={hide}
              aria-label={text.close}
              className="-mr-3 flex size-12 cursor-pointer items-center justify-center"
            >
              <svg aria-hidden viewBox="0 0 18 18" className="size-[18px] stroke-current stroke-[1.6]">
                <path d="m2 2 14 14M16 2 2 16" />
              </svg>
            </button>
          </div>
          <div className="flex items-stretch border-t border-line">
            <a href={`mailto:${email}`} className="flex min-h-14 min-w-0 flex-1 items-center active:bg-thumb">
              <span className="truncate">{copied ? `${text.copied} ✓` : email}</span>
            </a>
            <button
              type="button"
              onClick={copy}
              aria-label={text.copy}
              className="-mr-3 flex w-12 cursor-pointer items-center justify-center active:bg-thumb"
            >
              <svg aria-hidden viewBox="0 0 20 20" className="size-5 fill-none stroke-current stroke-[1.5]">
                <path d="M7 6.5h10.5v11H7zM13 6.5v-4H2.5v11H7" />
              </svg>
            </button>
          </div>
          {links.map(({ label, href }) => {
            const outside = !href.startsWith("tel:");
            return (
              <a
                key={href}
                href={href}
                {...(outside && { target: "_blank", rel: "noreferrer" })}
                className={row}
              >
                {label}
                <span aria-hidden className="font-sans">{outside ? "↗" : "→"}</span>
              </a>
            );
          })}
        </div>
        <span role="status" className="sr-only">{copied ? text.copied : ""}</span>
      </dialog>
    </>
  );
}
