import { AsciiGlobe } from "@/components/AsciiGlobe";
import { getI18n } from "@/i18n/dictionary";

export async function ProfileHeader() {
  const { dict } = await getI18n();

  return (
    <header className="flex w-full flex-col items-center">
      <AsciiGlobe hint={dict.actions.spinGlobe} />
      <div className="flex flex-col items-center gap-2 pt-7 pb-8 text-center">
        <h1 className="flex items-center gap-2">
          {/* Frame 0 faces Kazakhstan, so reduced-motion users see home. */}
          <span
            aria-hidden
            className="inline-block size-4 shrink-0 rounded-full bg-[url(/images/globe.webp)] bg-size-[960px_16px] bg-no-repeat motion-safe:animate-globe"
          />
          {dict.name}
        </h1>
        <p>{dict.role}</p>
      </div>
    </header>
  );
}
