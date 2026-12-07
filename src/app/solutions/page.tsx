import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { PAGE_HERO_VIDEOS } from "@/data/media";
import {
  SolutionsCatalogueClient,
  type PublicProductItem,
} from "@/components/products/SolutionsCatalogueClient";
import { ActionLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { OpenFieldSectionHeading } from "@/components/ui/OpenFieldSectionHeading";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { createSupabasePublicClient } from "@/lib/supabase/public";

export const metadata = buildPageMetadata({
  title: "Solutions & Products",
  description:
    "Explore proprietary digital platforms and solutions engineered by Open Field Technologies across Concept, In Development, and Available releases.",
  path: "/solutions",
});

export default async function SolutionsPage() {
  const supabase = createSupabasePublicClient();
  let products: PublicProductItem[] = [];

  if (supabase) {
    const { data } = await supabase
      .from("products")
      .select("id, name, slug, short_description, status, features")
      .eq("published", true)
      .order("is_featured", { ascending: false })
      .order("created_at", { ascending: false });

    if (Array.isArray(data)) {
      products = data.map((row) => ({
        id: row.id,
        name: row.name,
        slug: row.slug,
        short_description: row.short_description,
        status: row.status,
        features: Array.isArray(row.features) ? (row.features as string[]) : [],
      }));
    }
  }

  return (
    <>
      <PageHero
        backgroundVideo={PAGE_HERO_VIDEOS.solutions.mp4Url}
        eyebrow="Solutions & Products"
        title="Proprietary digital platforms & scalable software products."
        description="Open Field builds proprietary platforms alongside custom client engineering. Every product entry tracks its genuine lifecycle stage without artificial claims."
        breadcrumbs={[{ label: "Solutions & Products" }]}
        accentColor="gold"
        actions={
          <ActionLink
            href="/contact?category=enterprise_solution"
            variant="primary"
          >
            Request Solution Briefing
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ActionLink>
        }
      />

      <section className="bg-of-light py-20">
        <Container className="space-y-10">
          <OpenFieldSectionHeading
            number={1}
            title="Solutions & Products"
            subtitle="Proprietary platforms & scalable engineering releases."
          />
          <SolutionsCatalogueClient initialProducts={products} />
        </Container>
      </section>
    </>
  );
}
