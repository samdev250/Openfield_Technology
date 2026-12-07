import { ArrowLeft, Share2 } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { getSiteUrl } from "@/lib/env";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { createSupabasePublicClient } from "@/lib/supabase/public";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return buildPageMetadata({
    title: `Insight: ${slug}`,
    description: "Technical article from Open Field Technologies.",
    path: `/insights/${slug}`,
  });
}

async function InsightDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const supabase = createSupabasePublicClient();

  if (!supabase) {
    notFound();
  }

  const { data: article } = await supabase
    .from("articles")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();

  if (!article) {
    notFound();
  }

  return (
    <>
      <PageHero
        eyebrow={`Insight · ${article.reading_time_minutes ?? 3} min read`}
        title={article.title}
        description={article.excerpt}
        breadcrumbs={[
          { label: "Insights", href: "/insights" },
          { label: article.title },
        ]}
      />

      <section className="bg-white py-20">
        <Container size="narrow" className="space-y-8">
          <article className="prose max-w-none whitespace-pre-line text-base leading-relaxed text-of-navy/85">
            {article.content}
          </article>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-8 border-t border-of-navy/10">
            <Link
              href="/insights"
              className="inline-flex items-center gap-2 text-sm font-semibold text-of-blue hover:underline"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Insights
            </Link>

            <div className="flex items-center gap-3 text-xs text-of-navy/60">
              <Share2 className="h-4 w-4" aria-hidden="true" />
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                  `${getSiteUrl()}/insights/${article.slug}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border border-of-navy/15 px-3 py-1.5 font-medium text-of-navy hover:bg-of-light"
              >
                Share on LinkedIn
              </a>
              <a
                href={`https://x.com/intent/tweet?text=${encodeURIComponent(
                  article.title
                )}&url=${encodeURIComponent(
                  `${getSiteUrl()}/insights/${article.slug}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border border-of-navy/15 px-3 py-1.5 font-medium text-of-navy hover:bg-of-light"
              >
                Share on X
              </a>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

export default function InsightDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="py-24 text-center text-sm text-of-navy/60">
          Loading insight...
        </div>
      }
    >
      <InsightDetailContent params={params} />
    </Suspense>
  );
}
