import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import { Suspense } from "react";
import { ContactForm } from "@/components/forms/ContactForm";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { VERIFIED_MEDIA } from "@/data/media";
import { PAGE_HERO_VIDEOS } from "@/data/media";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "Contact Open Field Technologies",
  description:
    "Contact Open Field Technologies for project inquiries, consultations, partnerships, enterprise solutions, and training.",
  path: "/contact",
});

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.52 3.48A11.94 11.94 0 0 0 12.02 0C5.4 0 .02 5.37.02 12c0 2.12.55 4.19 1.6 6.02L0 24l6.13-1.6A11.95 11.95 0 0 0 12.01 24h.01c6.62 0 12-5.38 12-12 0-3.2-1.25-6.21-3.5-8.52ZM12.02 21.8c-1.86 0-3.68-.5-5.27-1.44l-.38-.23-3.64.95.97-3.55-.25-.36A9.77 9.77 0 0 1 2.22 12c0-5.4 4.4-9.8 9.81-9.8 2.62 0 5.08 1.02 6.93 2.88A9.73 9.73 0 0 1 21.82 12c0 5.4-4.4 9.8-9.8 9.8Zm5.38-7.34c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.66.15-.2.3-.76.96-.94 1.16-.17.2-.34.22-.64.07-.3-.15-1.24-.46-2.36-1.46-.87-.78-1.46-1.74-1.63-2.03-.17-.3-.02-.46.13-.61.13-.13.3-.34.44-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.6-.91-2.2-.24-.57-.48-.5-.66-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.2 5.08 4.49.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
    </svg>
  );
}

const MAP_QUERY = "Kigali, Nyarugenge, Rwanda";
const MAP_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&output=embed`;
const MAP_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAP_QUERY)}`;

export default function ContactPage() {
  return (
    <>
      <PageHero
        backgroundVideo={PAGE_HERO_VIDEOS.contact.mp4Url}
        eyebrow="Contact Us"
        title="Get in touch with Open Field."
        description="Share your project, training, or partnership needs and our team will respond with the right next step."
        breadcrumbs={[{ label: "Contact" }]}
        accentColor="blue"
      />

      <section className="bg-of-light py-8 lg:py-10">
        <Container>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <div className="flex items-start gap-3 rounded-lg border border-of-navy/10 bg-white px-4 py-4">
              <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center border border-of-blue/15 bg-of-blue/[0.06] text-of-blue">
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-of-navy/45">Visit us</p>
                <p className="mt-1.5 text-sm font-semibold text-of-navy">Kigali, Nyarugenge</p>
                <p className="mt-1 text-sm text-of-navy/65">Rwanda (Headquarters)</p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-lg border border-of-navy/10 bg-white px-4 py-4">
              <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center border border-of-blue/15 bg-of-blue/[0.06] text-of-blue">
                <Mail className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-of-navy/45">Email us</p>
                <a href="mailto:info@openfield.rw" className="mt-1.5 block text-sm font-semibold text-of-navy hover:text-of-blue">info@openfield.rw</a>
                <a href="mailto:openfieldrwanda@gmail.com" className="mt-1 block break-all text-sm text-of-navy/65 hover:text-of-blue">openfieldrwanda@gmail.com</a>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-lg border border-of-navy/10 bg-white px-4 py-4">
              <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center border border-of-green/20 bg-of-green/[0.06] text-of-green">
                <Phone className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-of-navy/45">Call us</p>
                <a href="tel:+250780112019" className="mt-1.5 block text-sm font-semibold text-of-navy hover:text-of-blue">+250 780 112 019</a>
                <a href="https://wa.me/250780112019" target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex items-center gap-1.5 text-sm text-of-navy/65 hover:text-of-green">
                  <WhatsAppIcon className="h-3.5 w-3.5 text-of-green" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-lg border border-of-navy/10 bg-white px-4 py-4">
              <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center border border-of-blue/15 bg-of-blue/[0.06] text-of-blue">
                <Clock className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-of-navy/45">Opening hours</p>
                <p className="mt-1.5 text-sm font-semibold text-of-navy">Monday ? Friday</p>
                <p className="mt-1 text-sm text-of-navy/65">8:00 AM ? 5:00 PM (CAT)</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-white py-4 lg:py-6">
        <Container className="space-y-3">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-of-blue">Get in touch</p>
              <h2 className="mt-1 font-display text-xl font-bold tracking-tight text-of-navy sm:text-2xl">Tell us how we can help.</h2>
            </div>
            <p className="max-w-md text-sm text-of-navy/70 sm:text-right">
              Share a few details and our team will respond with the right next step.
            </p>
          </div>

          <div className="overflow-hidden rounded-lg border border-of-navy/10 bg-of-light shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="relative min-h-[180px] sm:min-h-[220px] lg:col-span-4 lg:min-h-[260px]">
                <Image
                  src={VERIFIED_MEDIA.engineeringCollaboration.url}
                  alt={VERIFIED_MEDIA.engineeringCollaboration.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-of-navy/25" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-of-navy/85 to-transparent p-4 text-white">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-of-gold">Open Field Technologies</p>
                  <p className="mt-1 font-display text-lg font-bold">Let&apos;s engineer your next idea.</p>
                </div>
              </div>

              <div className="border-b border-of-navy/10 bg-white p-4 sm:p-5 lg:col-span-4 lg:border-b-0 lg:border-x">
                <Suspense fallback={<div className="border border-of-navy/10 bg-of-light p-4 text-sm text-of-navy/60">Loading enquiry form...</div>}>
                  <ContactForm />
                </Suspense>
              </div>

              <div className="flex flex-col bg-of-light lg:col-span-4">
                <div className="border-b border-of-navy/10 px-4 py-3">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-of-navy/50">Exact location</p>
                  <div className="mt-1 flex items-start justify-between gap-3">
                    <p className="text-xs font-semibold leading-relaxed text-of-navy">Kigali, Nyarugenge <span className="font-normal text-of-navy/65">? Rwanda</span></p>
                    <a href={MAP_LINK} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-of-blue hover:text-of-navy">
                      Directions
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
                <div className="min-h-[150px] flex-1 bg-[#e9eef5]">
                  <iframe
                    title="Open Field Technologies location map"
                    src={MAP_EMBED}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full min-h-[150px] w-full border-0"
                  />
                </div>
                <a
                  href={MAP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border-t border-of-navy/10 bg-white px-4 py-2.5 text-xs font-semibold text-of-navy transition-colors hover:bg-of-light hover:text-of-blue"
                >
                  Open Exact Location In Google Maps
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
