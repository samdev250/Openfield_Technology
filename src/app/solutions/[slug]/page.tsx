import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PageHero } from "@/components/layout/PageHero";
import { ActionLink } from "@/components/ui/Button";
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
    title: `Solution: ${slug}`,
    description:
      "Proprietary software and digital platform details from Open Field Technologies.",
    path: `/solutions/${slug}`,
  });
}

async function SolutionDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const supabase = createSupabasePublicClient();

  if (!supabase) {
    notFound();
  }

  const { data: product } = await supabase
    .from("products")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();

  if (!product) {
    notFound();
  }

  const features = Array.isArray(product.features)
    ? (product.features as string[])
    : [];

  return (
    <>
      <PageHero
        eyebrow={`Solution · ${String(product.status).replace("_", " ")}`}
        title={product.name}
        description={product.short_description}
        breadcrumbs={[
          { label: "Solutions & Products", href: "/solutions" },
          { label: product.name },
        ]}
        actions={
          <ActionLink
            href="/contact?category=enterprise_solution"
            variant="primary"
          >
            Request Demo or Briefing
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ActionLink>
        }
      />

      <section className="bg-white py-20">
        <Container size="narrow" className="space-y-8">
          {product.full_description ? (
            <div className="prose max-w-none">
              <p className="text-base leading-relaxed text-of-navy/85 whitespace-pre-line">
                {product.full_description}
              </p>
            </div>
          ) : null}

          {features.length > 0 ? (
            <div className="border border-of-navy/10 bg-of-light p-7">
              <h2 className="font-display text-xl font-bold text-of-navy">
                Key Capabilities
              </h2>
              <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2 text-sm text-of-navy"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-of-green"
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <Link
            href="/solutions"
            className="inline-flex items-center gap-2 text-sm font-semibold text-of-blue hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Solutions &amp; Products
          </Link>
        </Container>
      </section>
    </>
  );
}

export default function SolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="py-24 text-center text-sm text-of-navy/60">
          Loading solution...
        </div>
      }
    >
      <SolutionDetailContent params={params} />
    </Suspense>
  );
}
