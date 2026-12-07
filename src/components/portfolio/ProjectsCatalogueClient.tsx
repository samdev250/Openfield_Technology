"use client";

import { ArrowRight, FolderGit2, Search } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ActionLink } from "@/components/ui/Button";
import { BUSINESS_DIVISIONS } from "@/data/divisions";
import type { ProjectStatus } from "@/types/domain";

export interface PublicProjectItem {
  id: string;
  title: string;
  slug: string;
  summary: string;
  division_slug: string;
  status: ProjectStatus;
  technologies: string[];
}

export function ProjectsCatalogueClient({
  initialProjects,
}: {
  initialProjects: PublicProjectItem[];
}) {
  const [query, setQuery] = useState("");
  const [selectedDivision, setSelectedDivision] = useState<string>("all");

  const filtered = useMemo(() => {
    return initialProjects.filter((project) => {
      const matchesDivision =
        selectedDivision === "all" ||
        project.division_slug === selectedDivision;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.summary.toLowerCase().includes(q) ||
        project.technologies.some((t) => t.toLowerCase().includes(q));
      return matchesDivision && matchesQuery;
    });
  }, [initialProjects, query, selectedDivision]);

  return (
    <div className="space-y-8">
      {/* Filter & Search Bar */}
      <div className="flex flex-col gap-4 rounded-2xl border border-of-navy/10 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-of-navy/50"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search verified projects or technologies..."
            aria-label="Search projects"
            className="h-10 w-full border border-of-navy/15 bg-of-light/60 pl-10 pr-4 text-sm text-of-navy placeholder:text-of-navy/50 focus:border-of-blue focus:bg-white focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedDivision("all")}
            className={`px-3 py-1.5 text-xs font-medium transition-colors border border-transparent ${
              selectedDivision === "all"
                ? "bg-of-navy text-white"
                : "bg-of-light text-of-navy hover:bg-of-navy/10"
            }`}
          >
            All Divisions
          </button>
          {BUSINESS_DIVISIONS.map((div) => (
            <button
              key={div.slug}
              type="button"
              onClick={() => setSelectedDivision(div.slug)}
              className={`px-3 py-1.5 text-xs font-medium transition-colors border border-transparent ${
                selectedDivision === div.slug
                  ? "bg-of-blue text-white"
                  : "bg-of-light text-of-navy hover:bg-of-navy/10"
              }`}
            >
              {div.shortTitle}
            </button>
          ))}
        </div>
      </div>

      {/* Results or Honest Empty State */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <article
              key={project.id}
              className="flex h-full flex-col justify-between border border-of-navy/10 bg-white p-7 shadow-sm"
            >
              <div>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-of-blue">
                  {project.status.replace("_", " ")}
                </span>
                <h2 className="mt-3 font-display text-xl font-bold text-of-navy">
                  {project.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-of-navy/75">
                  {project.summary}
                </p>
                {project.technologies.length > 0 ? (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="border border-of-navy/10 bg-of-light px-2 py-0.5 text-[11px] font-medium text-of-navy"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>
              <div className="mt-6 pt-4 border-t border-of-navy/10">
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-of-blue hover:underline"
                >
                  Inspect project
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-of-navy/12 bg-white p-10 text-center shadow-sm">
          <span className="mx-auto inline-flex h-12 w-12 items-center justify-center bg-of-navy text-white">
            <FolderGit2 className="h-6 w-6 text-of-blue" aria-hidden="true" />
          </span>
          <h2 className="mt-4 font-display text-2xl font-bold text-of-navy">
            {initialProjects.length === 0
              ? "No Verified Projects Published Yet"
              : "No Projects Match Your Filter"}
          </h2>
          <p className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-of-navy/75">
            {initialProjects.length === 0
              ? "Open Field Technologies strictly publishes verified, client-approved portfolio work. As projects are documented and published through the Supabase portfolio registry, they will appear here automatically."
              : "Try clearing your search term or selecting a different division filter."}
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <ActionLink href="/contact?category=project" variant="primary">
              Start a Project With Us
            </ActionLink>
            <ActionLink href="/services" variant="outline-dark">
              Review Our Capabilities
            </ActionLink>
          </div>
        </div>
      )}
    </div>
  );
}
