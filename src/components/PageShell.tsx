import { Footer } from "@/components/Footer";
import { SiteNav, type NavKey } from "@/components/SiteNav";
import { StationMark } from "@/components/StationMark";
import type { Station } from "@/lib/station";

/**
 * The reading column: left half on wide screens, below the stage on phones.
 * `station` is the object the 3D desk shows for this page.
 */
export function PageShell({
  children,
  station,
  active,
  within,
}: {
  children: React.ReactNode;
  station: Station;
  active?: NavKey;
  /** The page belongs to `active` but is not that page itself. */
  within?: boolean;
}) {
  return (
    <main className="flex min-h-[64svh] flex-col lg:min-h-svh lg:w-1/2">
      <StationMark at={station} />
      <SiteNav active={active} within={within} />
      <div className="flex flex-1 flex-col gap-14 px-5 pt-9 pb-10 sm:px-10 lg:gap-16 lg:px-[clamp(40px,4.5vw,88px)] lg:pt-12">
        <div className="w-full max-w-[640px] flex-1">{children}</div>
        <Footer />
      </div>
    </main>
  );
}
