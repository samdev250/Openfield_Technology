import { ArrowLeft, CheckCircle2 } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { createSupabasePublicClient } from "@/lib/supabase/public";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return buildPageMetadata({
    title: `Project: ${slug}`,
    description: "Verified project case study from Open Field Technologies.",
    path: `/projects/${slug}`,
  });
}

async function ProjectDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const supabase = createSupabasePublicClient();

  if (!supabase) {
    notFound();
  }

  const { data: project } = await supabase
    .from("projects")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();

  if (!project) {
    notFound();
  }

  const technologies = Array.isArray(project.technologies)
    ? (project.technologies as string[])
    : [];
  const outcomes = Array.isArray(project.verified_outcomes)
    ? (project.verified_outcomes as string[])
    : [];

  return (
    <>
      <PageHero
        eyebrow={`Project · ${String(project.status).replace("_", " ")}`}
        title={project.title}
        description={project.summary}
        breadcrumbs={[
          { label: "Projects", href: "/projects" },
          { label: project.title },
        ]}
      />

      <section className="bg-white py-20">
        <Container size="narrow" className="space-y-8">
          {project.case_study_body ? (
            <p className="text-base leading-relaxed text-of-navy/85 whitespace-pre-line">
              {project.case_study_body}
            </p>
          ) : null}

          {technologies.length > 0 ? (
            <div>
              <h2 className="font-display text-lg font-bold text-of-navy">
                Technologies Used
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-of-navy/10 bg-of-light px-3 py-1 text-xs font-medium text-of-navy"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ) : null}

          {outcomes.length > 0 ? (
            <div className="border border-of-navy/10 bg-of-light p-6">
              <h2 className="font-display text-lg font-bold text-of-navy">
                Verified Outcomes
              </h2>
              <ul className="mt-3 space-y-2">
                {outcomes.map((outcome) => (
                  <li
                    key={outcome}
                    className="flex items-start gap-2 text-sm text-of-navy/85"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-of-green"
                      aria-hidden="true"
                    />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm font-semibold text-of-blue hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Projects
          </Link>
        </Container>
      </section>
    </>
  );
}

export default function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="py-24 text-center text-sm text-of-navy/60">
          Loading project...
        </div>
      }
    >
      <ProjectDetailContent params={params} />
    </Suspense>
  );
}
