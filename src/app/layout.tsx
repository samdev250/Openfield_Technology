import type { Metadata } from "next";
import { DM_Sans, IBM_Plex_Mono, Sora } from "next/font/google";
import { Suspense } from "react";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { SiteHeader } from "@/components/navigation/SiteHeader";
import { StructuredData } from "@/components/seo/StructuredData";
import { BRAND_CONFIG } from "@/lib/brand";
import { getSiteUrl } from "@/lib/env";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: `${BRAND_CONFIG.companyName} | ${BRAND_CONFIG.tagline}`,
    template: `%s | ${BRAND_CONFIG.companyName}`,
  },
  description:
    "Open Field Technologies is a technology engineering, innovation, and digital solutions company headquartered in Rwanda—delivering software engineering, AI & automation, digital transformation, IT infrastructure & cybersecurity, emerging technology R&D, and technology education.",
  openGraph: {
    type: "website",
    siteName: BRAND_CONFIG.companyName,
    title: `${BRAND_CONFIG.companyName} | ${BRAND_CONFIG.tagline}`,
    description:
      "We engineer intelligent technologies, develop powerful digital solutions and transform ambitious ideas into meaningful innovations.",
    locale: "en_RW",
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND_CONFIG.companyName} | ${BRAND_CONFIG.tagline}`,
    description:
      "Technology Without Boundaries. Ideas into innovation. Innovation into impact.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${sora.variable} ${dmSans.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white text-of-navy">
        <StructuredData />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-of-navy focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>
        <MotionProvider>
          <Suspense
            fallback={
              <div
                className="h-[74px] border-b border-of-navy/10 bg-white/90"
                aria-hidden="true"
              />
            }
          >
            <SiteHeader />
          </Suspense>
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </MotionProvider>
      </body>
    </html>
  );
}
