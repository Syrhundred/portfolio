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
}: {
  children: React.ReactNode;
  station: Station;
  active?: NavKey;
}) {
  return (
    <main className="flex min-h-[64svh] flex-col gap-12 px-5 pt-5 pb-10 sm:px-10 lg:min-h-svh lg:w-1/2 lg:gap-16 lg:px-[clamp(40px,4.5vw,88px)] lg:pt-9">
      <StationMark at={station} />
      <SiteNav active={active} />
      <div className="w-full max-w-[640px] flex-1">{children}</div>
      <Footer />
    </main>
  );
}
