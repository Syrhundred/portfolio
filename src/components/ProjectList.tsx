import { ProjectCover } from "@/components/ProjectCover";
import { StationSection } from "@/components/StationMark";
import { projects } from "@/data/projects";
import { getI18n } from "@/i18n/dictionary";

/**
 * One section per project; each gets its moment on the 3D desk. On phones they
 * are cards to swipe through while the camera flies along above.
 */
export async function ProjectList() {
  const { dict } = await getI18n();
  const t = dict.projectsPage;

  const cards = projects.map((project, i) => {
    const text = t.items[project.id];
    const body = (
      <>
        <p className="flex justify-between gap-4 font-mono text-[13px] tracking-[0.5px] text-muted">
          <span>
            {String(i + 1).padStart(2, "0")} — {text.type}
          </span>
          <span>{project.year}</span>
        </p>
        <h2 className="flex items-baseline justify-between gap-4 font-display text-[clamp(26px,2.7vw,40px)] leading-[1.1] tracking-[-0.02em]">
          <span className={project.href ? "group-hover:underline" : undefined}>{text.name}</span>
          {project.href && <span aria-hidden className="hidden lg:inline">↗</span>}
        </h2>
        <p className="max-w-[52ch] text-soft">{text.description}</p>
        {/* A finger needs something that looks like a button. */}
        {project.href && (
          <span className="mt-auto flex h-12 items-center justify-center gap-2 border border-ink bg-ink font-mono text-[14px] text-paper lg:hidden">
            {dict.actions.view} <span aria-hidden className="font-sans">↗</span>
          </span>
        )}
        <ProjectCover project={project} name={text.name} placeholder={t.screenshot} />
      </>
    );
    const className = "group flex flex-1 flex-col gap-4 lg:gap-5";
    return (
      <StationSection
        key={project.id}
        at={project.id}
        // the margin keeps a jump to a card from scrolling the stage away
        className="flex w-[min(88%,560px)] shrink-0 snap-center scroll-mt-[100svh] flex-col border border-line p-4 lg:w-auto lg:scroll-mt-0 lg:border-0 lg:border-t lg:px-0 lg:py-14"
      >
        {project.href ? (
          <a href={project.href} target="_blank" rel="noreferrer" className={className}>
            {body}
          </a>
        ) : (
          <div className={className}>{body}</div>
        )}
      </StationSection>
    );
  });

  return (
    <div className="-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth px-5 [scrollbar-width:none] motion-reduce:scroll-auto sm:-mx-10 sm:px-10 lg:mx-0 lg:block lg:overflow-visible lg:px-0">
      {cards}
    </div>
  );
}
