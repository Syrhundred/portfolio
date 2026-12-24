"use client";

import { useSyncExternalStore } from "react";
import { StationLink } from "@/components/StationMark";
import type { ProjectId } from "@/data/projects";
import { getStation, onStation } from "@/lib/station";

/**
 * Links to each project on the page. On phones they sit right under the stage
 * and show which card is on screen while the cards are swiped.
 */
export function ProjectTabs({ label, items }: { label: string; items: { id: ProjectId; name: string }[] }) {
  const current = useSyncExternalStore(onStation, getStation, () => null);

  return (
    <nav
      aria-label={label}
      className="-mx-5 mb-5 flex border-b border-line px-3 sm:-mx-10 sm:px-8 lg:mx-0 lg:mb-0 lg:flex-wrap lg:gap-2 lg:border-0 lg:px-0 lg:pb-9"
    >
      {items.map(({ id, name }) => (
        <StationLink
          key={id}
          to={id}
          href={`#${id}`}
          // the router ignores a link to the hash already in the address
          onClick={() => document.getElementById(id)?.scrollIntoView()}
          aria-current={id === current ? "true" : undefined}
          className="-mb-px flex h-12 flex-1 items-center justify-center border-b-2 border-transparent font-mono text-[14px] text-muted aria-[current]:border-ink aria-[current]:text-ink lg:mb-0 lg:h-11 lg:flex-none lg:border lg:border-ink lg:px-4 lg:text-[13px] lg:tracking-[0.5px] lg:text-ink lg:transition-colors lg:hover:bg-ink lg:hover:text-paper"
        >
          {name}
        </StationLink>
      ))}
    </nav>
  );
}
