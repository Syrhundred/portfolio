import { ProjectCover } from "@/components/ProjectCover";
import { StationSection } from "@/components/StationMark";
import { projects } from "@/data/projects";
import { getI18n } from "@/i18n/dictionary";

/** One tall section per project, so each gets its moment on the 3D desk. */
export async function ProjectList() {
  const { dict } = await getI18n();
  const t = dict.projectsPage;

  return projects.map((project, i) => {
    const text = t.items[project.id];
    const body = (
      <>
        <p className="flex justify-between gap-4 font-mono text-[12px] tracking-[0.5px] text-muted">
          <span>
            {String(i + 1).padStart(2, "0")} — {text.type}
          </span>
          <span>{project.year}</span>
        </p>
        <h2 className="flex items-baseline justify-between gap-4 font-display text-[clamp(26px,2.7vw,40px)] leading-[1.1] tracking-[-0.02em]">
          <span className={project.href ? "group-hover:underline" : undefined}>{text.name}</span>
          {project.href && <span aria-hidden>↗</span>}
        </h2>
        <p className="max-w-[52ch] text-soft">{text.description}</p>
        <ProjectCover project={project} name={text.name} placeholder={t.screenshot} />
      </>
    );
    const className = "group flex flex-col gap-5";
    return (
      <StationSection
        key={project.id}
        at={project.id}
        className="flex min-h-[58svh] scroll-mt-[40svh] flex-col justify-center border-t border-line py-12 lg:min-h-[78svh] lg:scroll-mt-0"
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
}
