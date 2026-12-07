"use client";

import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { getButtonClasses } from "@/components/ui/Button";
import { BUSINESS_DIVISIONS } from "@/data/divisions";
import { PRIMARY_NAV_ITEMS } from "@/data/navigation";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpenForPath, setMobileOpenForPath] = useState<string | null>(null);
  const [servicesOpenForPath, setServicesOpenForPath] = useState<string | null>(null);

  const mobileOpen = mobileOpenForPath === pathname;
  const servicesOpen = servicesOpenForPath === pathname;

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMobileOpenForPath(null);
        setServicesOpenForPath(null);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const isRouteActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-of-navy/10 bg-white">
      <div className="mx-auto flex h-[86px] max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-of-blue"
          aria-label="Open Field Technologies Home"
        >
          <BrandLogo variant="horizontal" tone="light" size="header" />
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-1"
        >
          {PRIMARY_NAV_ITEMS.map((item) => {
            const active = isRouteActive(item.href);

            if (item.hasDropdown) {
              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setServicesOpenForPath(pathname)}
                  onMouseLeave={() => setServicesOpenForPath(null)}
                >
                  <button
                    type="button"
                    aria-expanded={servicesOpen}
                    aria-controls="desktop-services-menu"
                    onClick={() =>
                      setServicesOpenForPath((prev) =>
                        prev === pathname ? null : pathname
                      )
                    }
                    className={cn(
                      "group relative inline-flex items-center gap-1 rounded-md px-2.5 py-2 text-[13px] font-semibold whitespace-nowrap transition-colors",
                      active
                        ? "text-of-blue"
                        : "text-of-navy/85 hover:text-of-blue"
                    )}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={cn(
                        "h-3.5 w-3.5 transition-transform duration-200",
                        servicesOpen && "rotate-180"
                      )}
                      aria-hidden="true"
                    />
                    <span
                      className={cn(
                        "pointer-events-none absolute inset-x-2.5 bottom-0.5 grid h-[2px] origin-left grid-cols-3 overflow-hidden transition-transform duration-200",
                        active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      )}
                      aria-hidden="true"
                    >
                      <span className="bg-of-blue" />
                      <span className="bg-of-green" />
                      <span className="bg-of-gold" />
                    </span>
                  </button>

                  <AnimatePresence>
                    {servicesOpen ? (
                      <motion.div
                        id="desktop-services-menu"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.18 }}
                        className="absolute left-1/2 top-full z-50 mt-2 w-[620px] -translate-x-1/2 border border-of-navy/10 bg-white p-4 shadow-lg shadow-of-navy/8"
                      >
                        <div className="mb-3 flex items-center justify-between border-b border-of-navy/8 pb-2.5 px-2">
                          <div>
                            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-of-blue">
                              Six Business Divisions
                            </p>
                            <p className="text-xs text-of-navy/70">
                              Integrated engineering, intelligence, infrastructure &amp; education
                            </p>
                          </div>
                          <Link href="/services" className="inline-flex items-center gap-1 text-xs font-semibold text-of-blue hover:underline">
                            All Services
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          {BUSINESS_DIVISIONS.map((division) => (
                            <Link
                              key={division.slug}
                              href={`/services/${division.slug}`}
                              className="group border border-transparent p-2.5 transition-colors hover:border-of-navy/10 hover:bg-of-light"
                            >
                              <div className="flex items-center gap-2">
                                <span className="h-2 w-2 shrink-0 rotate-45" style={{ backgroundColor: division.accentHex }} aria-hidden="true" />
                                <span className="text-xs font-semibold text-of-navy group-hover:text-of-blue">{division.shortTitle}</span>
                              </div>
                              <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-of-navy/70">{division.tagline}</p>
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            }

              return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "group relative rounded-md px-2.5 py-2 text-[13px] font-semibold whitespace-nowrap transition-colors",
                  active
                    ? "text-of-blue"
                    : "text-of-navy/85 hover:text-of-blue"
                )}
              >
                {item.label}
                <span
                  className={cn(
                    "pointer-events-none absolute inset-x-2.5 bottom-0.5 grid h-[2px] origin-left grid-cols-3 overflow-hidden transition-transform duration-200",
                    active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  )}
                  aria-hidden="true"
                >
                  <span className="bg-of-blue" />
                  <span className="bg-of-green" />
                  <span className="bg-of-gold" />
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5 shrink-0">
          <Link
            href="/contact?category=project"
            className={getButtonClasses({
              variant: "primary",
              size: "sm",
              className: "hidden sm:inline-flex px-4",
            })}
          >
            Start a Project
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() =>
              setMobileOpenForPath((prev) =>
                prev === pathname ? null : pathname
              )
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-of-navy/15 bg-white text-of-navy hover:bg-of-light xl:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-of-navy/10 bg-white xl:hidden"
          >
            <nav
              aria-label="Mobile Navigation"
              className="mx-auto max-h-[calc(100vh-76px)] max-w-4xl space-y-1 overflow-y-auto px-5 py-5"
            >
              {PRIMARY_NAV_ITEMS.map((item) => {
                const active = isRouteActive(item.href);
                return (
                  <div key={item.href}>
                    <Link
                      href={item.href}
                      className={cn(
                        "flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-semibold transition-colors",
                        active ? "bg-of-blue/8 text-of-blue" : "text-of-navy hover:bg-of-light"
                      )}
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="h-4 w-4 opacity-45" aria-hidden="true" />
                    </Link>

                    {item.hasDropdown ? (
                      <div className="mt-1 ml-3 grid grid-cols-1 gap-1 border-l border-of-navy/10 pl-3 sm:grid-cols-2">
                        {BUSINESS_DIVISIONS.map((division) => (
                          <Link key={division.slug} href={`/services/${division.slug}`} className="rounded-md px-2.5 py-1.5 text-xs text-of-navy/75 hover:bg-of-light hover:text-of-navy">
                            {division.number}. {division.shortTitle}
                          </Link>
                        ))}
                      </div>
                    ) : null}
                  </div>
                );
              })}

              <div className="pt-4 border-t border-of-navy/10">
                <Link
                  href="/contact?category=project"
                  className={getButtonClasses({
                    variant: "primary",
                    size: "md",
                    className: "w-full",
                  })}
                >
                  Start a Project
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Four-color Open Field signature bar directly under navigation */}
      <div className="grid h-1 w-full grid-cols-4" aria-hidden="true">
        <span className="bg-of-navy" />
        <span className="bg-of-blue" />
        <span className="bg-of-green" />
        <span className="bg-of-gold" />
      </div>
    </header>
  );
}
