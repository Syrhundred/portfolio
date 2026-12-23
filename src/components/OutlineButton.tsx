type Props = {
  href: string;
  children: React.ReactNode;
};

export const outlineButton =
  "flex min-h-11 shrink-0 items-center border border-ink px-4 font-mono text-[13px] tracking-[0.5px] text-ink transition-colors hover:bg-ink hover:text-paper";

/** An outside link as a button. */
export function OutlineButton({ href, children }: Props) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={outlineButton}>
      {children}
    </a>
  );
}
