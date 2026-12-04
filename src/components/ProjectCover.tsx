import Image from "next/image";
import type { Project } from "@/data/projects";

/**
 * The 150px-tall thumbnail at the top of a project card. Projects with a
 * designed cover get a logo that plays a small scene about the product while
 * the card is hovered or focused (`card-hover:`, see globals.css); everything
 * else falls back to `project.image` or the "SCREENSHOT" placeholder.
 *
 * No JavaScript: hover states, CSS keyframes, and `@property` counters.
 */
export function ProjectCover({
  project,
  name,
  placeholder,
}: {
  project: Project;
  name: string;
  placeholder: string;
}) {
  switch (project.id) {
    case "seruen":
      return <SeruenCover name={name} />;
    case "edukey":
      return <EduKeyCover name={name} />;
    case "ecosystem":
      return <EcosystemCover name={name} />;
    default:
      return (
        <div className={`${frame} border-thumb-line bg-thumb`}>
          {project.image ? (
            <Image
              src={project.image}
              alt={name}
              fill
              sizes="(max-width: 440px) 100vw, 220px"
              className="object-cover"
            />
          ) : (
            <span className="text-[11px] tracking-[0.5px] text-tab-off">
              {placeholder}
            </span>
          )}
        </div>
      );
  }
}

const frame =
  "relative flex h-[150px] items-center justify-center overflow-hidden border";

/** Shared timing for the "count up / fill up" effects. */
const tick = "duration-[1400ms] ease-out motion-reduce:transition-none";

/* ── Seruen: the feet start walking, the Today ring fills to 4376 steps ── */

function SeruenCover({ name }: { name: string }) {
  return (
    <div
      role="img"
      aria-label={name}
      className={`${frame} border-seruen-bg bg-seruen-bg`}
    >
      <div className="relative flex size-[84px] items-center justify-center">
        <svg
          viewBox="0 0 100 100"
          aria-hidden
          className="absolute inset-0 -rotate-90 opacity-0 transition-opacity duration-300 card-hover:opacity-100"
        >
          <circle
            cx="50"
            cy="50"
            r="46"
            pathLength={1}
            className="fill-none stroke-seruen/15 [stroke-width:6]"
          />
          {/* 4 376 of 10 000 steps, as on the app's Today screen */}
          <circle
            cx="50"
            cy="50"
            r="46"
            pathLength={1}
            strokeDasharray="1"
            className={`fill-none stroke-seruen [stroke-dashoffset:1] [stroke-linecap:round] [stroke-width:6] transition-[stroke-dashoffset] ${tick} card-hover:[stroke-dashoffset:0.5624]`}
          />
        </svg>
        <Feet className="h-[58px] fill-seruen transition-transform duration-300 card-hover:scale-[0.78]" />
      </div>
      <p
        aria-hidden
        className={`absolute bottom-[9px] text-[10px] tracking-[0.5px] text-seruen opacity-0 transition-[opacity,--steps] ${tick} [counter-reset:steps_var(--steps)] before:content-[counter(steps)] card-hover:opacity-100 card-hover:[--steps:4376]`}
      >
        {" "}
        / 10 000
      </p>
    </div>
  );
}

function Feet({ className }: { className: string }) {
  // Each foot sits in a positioning <g>; the inner <g> carries the animation,
  // so the CSS transform does not replace the positioning one.
  const foot = "[transform-box:fill-box] origin-bottom";
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={className}>
      <g transform="translate(29 24) scale(-1 1) rotate(-24 12 19)">
        <g className={`${foot} motion-safe:card-hover:animate-step-left`}>
          <Foot />
        </g>
      </g>
      <g transform="translate(35 2) rotate(24 12 19)">
        <g className={`${foot} motion-safe:card-hover:animate-step-right`}>
          <Foot />
        </g>
      </g>
    </svg>
  );
}

/** A right footprint in a 24×38 box: sole plus five toes. */
function Foot() {
  return (
    <>
      <path d="M5 14C5 9.5 20 8.5 21 15c1 7-5 10.5-6 17-1 6.5-11 7-11-1 0-6 1-11 1-17Z" />
      <circle cx="7" cy="6" r="3.6" />
      <circle cx="12.5" cy="3.8" r="2.5" />
      <circle cx="16.6" cy="4.4" r="2.1" />
      <circle cx="20" cy="6.6" r="1.8" />
      <circle cx="22.4" cy="9.8" r="1.5" />
    </>
  );
}

/* ── EduKey: the book's grain redraws, a UNT score climbs to 138/140 ── */

function EduKeyCover({ name }: { name: string }) {
  return (
    <div
      role="img"
      aria-label={name}
      className={`${frame} border-edukey-bg bg-edukey-bg`}
    >
      <div className="flex items-center gap-3 transition-transform duration-500 card-hover:-translate-y-2.5">
        <BookMark className="h-[50px] fill-none stroke-edukey" />
        <Image
          src="/images/projects/edukey-wordmark.png"
          alt=""
          width={479}
          height={166}
          className="h-[32px] w-auto"
        />
      </div>
      <div
        aria-hidden
        className="absolute bottom-[14px] flex items-center gap-2 text-[10px] tracking-[0.5px] text-edukey opacity-0 transition-opacity duration-300 card-hover:opacity-100"
      >
        <span>ҰБТ</span>
        <span className="h-[3px] w-[64px] overflow-hidden bg-edukey/20">
          <span
            className={`block h-full origin-left scale-x-0 bg-edukey transition-transform ${tick} card-hover:scale-x-[0.9857]`}
          />
        </span>
        <span
          className={`transition-[--score] ${tick} [counter-reset:score_var(--score)] before:content-[counter(score)] card-hover:[--score:138]`}
        >
          /140
        </span>
      </div>
    </div>
  );
}

/** EduKey's open-book mark: two pages with a wood-grain contour pattern. */
function BookMark({ className }: { className: string }) {
  const grain =
    "[stroke-width:1.1] motion-safe:card-hover:animate-draw";
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden
      className={`${className} [stroke-linejoin:round]`}
    >
      <g className="[stroke-width:1.8]">
        <path d="M6 6 32 27v33L6 44Z" />
        <path d="M58 6 32 27v33l26-16Z" />
        <path d="M3 9v37l26 16" />
        <path d="M61 9v37L35 62" />
      </g>
      <g strokeDasharray="1" className={grain}>
        <path pathLength={1} d="M7 14c6-3 11 1 14 6s6 10 2 14-9 1-9-5" />
        <path pathLength={1} d="M7 25c5-2 9 1 12 6s4 9 1 12-7 0-7-4" />
        <path pathLength={1} d="M10 40c2-4 6-3 8 0s3 7 7 9" />
        <path pathLength={1} d="M57 13c-6 1-11 6-13 12s-1 11 4 11 7-5 4-9" />
        <path pathLength={1} d="M57 24c-5 1-8 5-9 9s1 7 4 6" />
        <path pathLength={1} d="M38 52c2-6 6-10 11-11s8 1 8 1" />
      </g>
    </svg>
  );
}

/* ── Ecosystem: the app icon gives way to a clipboard hop, laptop → phone ── */

function EcosystemCover({ name }: { name: string }) {
  return (
    <div
      role="img"
      aria-label={name}
      className={`${frame} border-ecosystem-bg bg-ecosystem-bg`}
    >
      <div className="absolute flex size-[62px] items-center justify-center rounded-[16px] bg-linear-to-b from-ecosystem-from to-ecosystem-to shadow-[0_10px_22px_-8px_rgb(58_84_232/0.55)] transition-[opacity,scale] duration-300 card-hover:scale-75 card-hover:opacity-0">
        <svg viewBox="0 0 34 30" aria-hidden className="w-[36px]">
          <rect
            x="2.5"
            y="2.5"
            width="20"
            height="16"
            rx="3"
            className="fill-none stroke-white [stroke-width:2.4]"
          />
          <rect x="9" y="9" width="23" height="18" rx="3" className="fill-white" />
          <path
            d="M13 14.5h15M13 18.5h15M13 22.5h9"
            className="stroke-ecosystem [stroke-linecap:round] [stroke-width:2]"
          />
        </svg>
      </div>

      <div
        aria-hidden
        className="relative h-[60px] w-[150px] opacity-0 transition-opacity duration-300 card-hover:opacity-100"
      >
        <svg
          viewBox="0 0 64 44"
          className="absolute top-[10px] left-0 w-[64px] fill-none stroke-ecosystem [stroke-linecap:round] [stroke-width:2]"
        >
          <rect x="7" y="2" width="50" height="32" rx="2.5" />
          <path d="M1 40h62" />
        </svg>
        <svg
          viewBox="0 0 26 46"
          className="absolute top-[8px] right-0 w-[26px] fill-none stroke-ecosystem [stroke-width:2]"
        >
          <rect x="1" y="1" width="24" height="44" rx="5" />
        </svg>
        {/* transfer bar on the phone screen */}
        <span className="absolute top-[38px] right-[5px] h-[3px] w-[16px] overflow-hidden rounded-full bg-ecosystem/20">
          <span className="block h-full origin-left scale-x-0 rounded-full bg-ecosystem motion-safe:card-hover:animate-fill" />
        </span>
        {/* the clipboard item in flight */}
        <span className="absolute top-[20px] left-[24px] flex h-[13px] w-[18px] flex-col justify-center gap-[2px] rounded-[3px] bg-ecosystem px-[3px] opacity-0 shadow-[0_4px_8px_-3px_rgb(58_84_232/0.6)] motion-safe:card-hover:animate-fly">
          <span className="h-px w-full bg-white" />
          <span className="h-px w-full bg-white" />
          <span className="h-px w-2/3 bg-white" />
        </span>
      </div>
    </div>
  );
}
