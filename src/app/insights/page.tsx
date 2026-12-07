import { PageHero } from "@/components/layout/PageHero";
import { PAGE_HERO_VIDEOS } from "@/data/media";
import {
  InsightsCatalogueClient,
  type PublicArticleItem,
} from "@/components/sections/InsightsCatalogueClient";
import { Container } from "@/components/ui/Container";
import { OpenFieldSectionHeading } from "@/components/ui/OpenFieldSectionHeading";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { createSupabasePublicClient } from "@/lib/supabase/public";

export const metadata = buildPageMetadata({
  title: "Insights & Research Notes",
  description:
    "Engineering perspectives, AI architecture notes, cybersecurity briefings, and technology education articles from Open Field Technologies.",
  path: "/insights",
});

export default async function InsightsPage() {
  const supabase = createSupabasePublicClient();
  let articles: PublicArticleItem[] = [];

  if (supabase) {
    const { data } = await supabase
      .from("articles")
      .select(
        "id, title, slug, excerpt, author_display_name, reading_time_minutes, published_at, article_categories(name)"
      )
      .eq("published", true)
      .order("is_featured", { ascending: false })
      .order("published_at", { ascending: false });

    if (Array.isArray(data)) {
      articles = data.map((row) => {
        const categoryRelation = row.article_categories as
          | { name?: string }
          | Array<{ name?: string }>
          | null;
        const categoryName = Array.isArray(categoryRelation)
          ? categoryRelation[0]?.name ?? null
          : categoryRelation?.name ?? null;

        return {
          id: row.id,
          title: row.title,
          slug: row.slug,
          excerpt: row.excerpt,
          author_display_name: row.author_display_name,
          reading_time_minutes: row.reading_time_minutes ?? 3,
          published_at: row.published_at,
          category_name: categoryName,
        };
      });
    }
  }

  return (
    <>
      <PageHero
        backgroundVideo={PAGE_HERO_VIDEOS.insights.mp4Url}
        eyebrow="Insights"
        title="Technical perspectives & engineering research notes."
        description="Articles, architecture deep-dives, and technology briefings authored by the Open Field Technologies team."
        breadcrumbs={[{ label: "Insights" }]}
      />

      <section className="bg-of-light py-20">
        <Container className="space-y-10">
          <OpenFieldSectionHeading
            number={1}
            title="Latest Insights & News"
            subtitle="Engineering perspectives & research briefings."
          />
          <InsightsCatalogueClient initialArticles={articles} />
        </Container>
      </section>
    </>
  );
}
