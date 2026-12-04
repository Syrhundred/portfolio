import Image from "next/image";
import type { CaseSlug } from "@/data/work";

/** Small square company badge shown before each entry in the work list. */
export function CompanyMark({ slug }: { slug: CaseSlug }) {
  const tile = "flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-[8px]";
  switch (slug) {
    case "globerce-capital":
      return (
        <Image
          src="/images/globerce-logo.png"
          alt=""
          width={36}
          height={36}
          className={tile}
        />
      );
    case "jaryq-lab":
      return (
        <span className={`${tile} border border-thumb-line bg-jaryq-bg`}>
          <JaryqMark className="size-[22px] fill-jaryq" />
        </span>
      );
    case "mindwave":
      return (
        <span className={`${tile} border border-thumb-line bg-mindwave-bg`}>
          <Image
            src="/images/mindwave-mark.png"
            alt=""
            width={107}
            height={88}
            className="w-[22px]"
          />
        </span>
      );
  }
}

/** Jaryq Lab's six-armed star; also used large in `CaseHero`. */
export function JaryqMark({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={className}>
      <rect x="8" y="39" width="84" height="22" rx="8" />
      <rect x="8" y="39" width="84" height="22" rx="8" transform="rotate(60 50 50)" />
      <rect x="8" y="39" width="84" height="22" rx="8" transform="rotate(120 50 50)" />
    </svg>
  );
}
