import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { PAGE_HERO_VIDEOS } from "@/data/media";
import {
  ProjectsCatalogueClient,
  type PublicProjectItem,
} from "@/components/portfolio/ProjectsCatalogueClient";
import { ActionLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { OpenFieldSectionHeading } from "@/components/ui/OpenFieldSectionHeading";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { createSupabasePublicClient } from "@/lib/supabase/public";

export const metadata = buildPageMetadata({
  title: "Projects & Portfolio",
  description:
    "Explore verified engineering projects, architectures, and documented outcomes delivered by Open Field Technologies.",
  path: "/projects",
});

export default async function ProjectsPage() {
  const supabase = createSupabasePublicClient();
  let projects: PublicProjectItem[] = [];

  if (supabase) {
    const { data } = await supabase
      .from("projects")
      .select("id, title, slug, summary, division_slug, status, technologies")
      .eq("published", true)
      .order("is_featured", { ascending: false })
      .order("created_at", { ascending: false });

    if (Array.isArray(data)) {
      projects = data.map((row) => ({
        id: row.id,
        title: row.title,
        slug: row.slug,
        summary: row.summary,
        division_slug: row.division_slug,
        status: row.status,
        technologies: Array.isArray(row.technologies)
          ? (row.technologies as string[])
          : [],
      }));
    }
  }

  return (
    <>
      <PageHero
        backgroundVideo={PAGE_HERO_VIDEOS.projects.mp4Url}
        eyebrow="Projects & Portfolio"
        title="Verified engineering work & documented systems."
        description="Filter verified projects by Open Field business division or technology stack. We never display fabricated case studies or unverified client claims."
        breadcrumbs={[{ label: "Projects" }]}
        actions={
          <ActionLink href="/contact?category=project" variant="primary">
            Start a Project
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ActionLink>
        }
      />

      <section className="bg-of-light py-20">
        <Container className="space-y-10">
          <OpenFieldSectionHeading
            number={1}
            title="Our Projects"
            subtitle="Verified engineering portfolio & documented deliveries."
          />
          <ProjectsCatalogueClient initialProjects={projects} />
        </Container>
      </section>
    </>
  );
}
