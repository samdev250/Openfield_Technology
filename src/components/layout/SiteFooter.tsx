import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { Container } from "@/components/ui/Container";
import { VERIFIED_MEDIA } from "@/data/media";
import { LEGAL_NAV_ITEMS, PRIMARY_NAV_ITEMS, SECONDARY_NAV_ITEMS } from "@/data/navigation";
import { BRAND_CONFIG } from "@/lib/brand";

export function SiteFooter() {
  const currentYear = 2026;
  const footerLinks = [...PRIMARY_NAV_ITEMS, ...SECONDARY_NAV_ITEMS];

  return (
    <footer className="relative overflow-hidden bg-of-navy text-white">
      <div className="relative z-10 grid h-1 w-full grid-cols-4" aria-hidden="true">
        <span className="bg-of-light" />
        <span className="bg-of-blue" />
        <span className="bg-of-green" />
        <span className="bg-of-gold" />
      </div>

      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Image
          src={VERIFIED_MEDIA.heroGlobalNetwork.url}
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-of-navy/94" />
      </div>

      <Container className="relative py-10 sm:py-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10 lg:items-start">
          <div className="text-center lg:col-span-5 lg:text-left">
            <div className="flex justify-center lg:justify-start">
              <BrandLogo variant="horizontal" tone="dark" size="footer" />
            </div>
            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-of-light/72 lg:mx-0">
              Technology engineering, artificial intelligence, digital platforms, cybersecurity, R&amp;D, and technology education headquartered in Rwanda.
            </p>
          </div>

          <div className="border-t border-white/10 pt-6 lg:col-span-4 lg:border-t-0 lg:pt-0">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-of-gold">
              Explore
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 text-sm sm:grid-cols-3">
              {footerLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-of-light/80 transition-colors hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-white/10 pt-6 lg:col-span-3 lg:border-t-0 lg:pt-0 lg:text-right">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-of-gold">
              Work With Us
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-of-light/72">
              Rwanda / {BRAND_CONFIG.domain.replace("https://", "")}
            </p>
            <div className="mt-5">
              <Link
                href="/contact"
                className="inline-flex w-full items-center justify-center gap-2 bg-of-blue px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-of-blue/90 sm:w-auto"
              >
                Start a Conversation
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-white/15 pt-5 text-sm text-of-light/60 sm:flex-row sm:items-center sm:justify-between">
          <p className="leading-relaxed">
            &copy; {currentYear} {BRAND_CONFIG.companyName}. All rights reserved.
          </p>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {LEGAL_NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
