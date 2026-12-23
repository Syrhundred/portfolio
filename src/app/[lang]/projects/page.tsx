import type { Metadata } from "next";
import { outlineButton } from "@/components/OutlineButton";
import { PageShell } from "@/components/PageShell";
import { ProjectList } from "@/components/ProjectList";
import { StationLink } from "@/components/StationMark";
import { projects } from "@/data/projects";
import { getI18n } from "@/i18n/dictionary";
import { alternates } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dict } = await getI18n();
  return { title: dict.meta.projects, alternates: alternates(locale, "/projects") };
}

export default async function ProjectsPage() {
  const { dict } = await getI18n();

  return (
    <PageShell station={projects[0].id} active="projects">
      {/* The nav already names the page for sighted visitors. */}
      <h1 className="sr-only">{dict.nav.projects}</h1>
      <nav aria-label={dict.nav.projects} className="flex flex-wrap gap-2 pb-9">
        {projects.map(({ id }) => (
          <StationLink key={id} to={id} href={`#${id}`} className={outlineButton}>
            {dict.projectsPage.items[id].name}
          </StationLink>
        ))}
      </nav>
      <ProjectList />
    </PageShell>
  );
}
