import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { ProjectList } from "@/components/ProjectList";
import { ProjectTabs } from "@/components/ProjectTabs";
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
      <div className="max-lg:-mt-7">
        <ProjectTabs
          label={dict.nav.projects}
          items={projects.map(({ id }) => ({ id, name: dict.projectsPage.items[id].name }))}
        />
      </div>
      <ProjectList />
    </PageShell>
  );
}
