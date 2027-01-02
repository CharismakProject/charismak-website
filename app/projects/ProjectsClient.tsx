"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

import { jobLine } from "@/lib/content/plain-words";
import type { EngagementTag, Project } from "../site-data";

type FilterValue = "All Projects" | EngagementTag;

const filters: FilterValue[] = [
  "All Projects",
  "Direct Contract",
  "Subcontract",
  "Consultancy",
  "Supervision",
  "Quantity Surveying",
  "Expatriate Experience",
];

export default function ProjectsClient({ initialProjects }: { initialProjects: Project[] }) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("All Projects");

  const visibleProjects = useMemo(
    () => initialProjects.filter((project) => project.showOnProjectsPage !== false),
    [initialProjects],
  );

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All Projects") return visibleProjects;
    return visibleProjects.filter((project) => project.engagementTag === activeFilter);
  }, [activeFilter, visibleProjects]);

  const companyFiltered = filteredProjects.filter((project) => project.publicCategory === "Charismak Project");
  const professionalFiltered = filteredProjects.filter((project) => project.publicCategory !== "Charismak Project");

  return (
    <main className="st pt-20">
      <section className="st-top">
        <h1>Projects</h1>
        <p className="st-p">Charismak’s own jobs come first. Below them is work our managing director did while employed by other companies. Those were not Charismak contracts, so each one names the company and the role he held.</p>
        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Show projects by type">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              aria-pressed={activeFilter === filter}
              onClick={() => setActiveFilter(filter)}
              className={`min-h-11 border px-4 text-base ${activeFilter === filter ? "border-[var(--cx-text)] bg-[var(--cx-text)] text-[var(--cx-void)]" : "border-[var(--cx-line-strong)] hover:border-[var(--cx-text)]"}`}
            >
              {filter === "All Projects" ? "All" : filter}
            </button>
          ))}
        </div>
        {filteredProjects.length === 0 ? (
          <p className="st-p">There is nothing under “{activeFilter}” yet. <button type="button" onClick={() => setActiveFilter("All Projects")} className="st-a">Show all projects</button></p>
        ) : null}
      </section>

      {companyFiltered.length ? (
        <section className="px-5 pb-16 md:px-8 md:pb-20 xl:px-12">
          <h2>Charismak jobs</h2>
          <div className="mt-8 grid gap-x-6 gap-y-12 md:grid-cols-2">
            {companyFiltered.map((project) => (
              <Link key={project.slug} href={`/projects/${project.slug}`} className="st-job">
                <ProjectPicture project={project} className="h-64 md:h-[26rem]" sizes="(max-width: 768px) 100vw, 50vw" />
                <h3>{project.title}</h3>
                <p className="st-note mt-1">{jobLine(project)}</p>
                <p className="mt-3 max-w-[62ch] leading-relaxed">{project.summary}</p>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {professionalFiltered.length ? (
        <section className="st-band st-tint">
          <h2>Our managing director’s earlier work</h2>
          <div className="mt-8 grid gap-x-12 gap-y-8 lg:grid-cols-2">
            {professionalFiltered.map((project) => (
              <Link key={project.slug} href={`/projects/${project.slug}`} className="st-job grid grid-cols-[7.5rem_1fr] gap-5 sm:grid-cols-[13rem_1fr]">
                <ProjectPicture project={project} className="h-28 sm:h-36" sizes="208px" />
                <div>
                  <h3 className="!mt-0">{project.title}</h3>
                  <p className="st-note mt-1">{project.role} with {project.organisation}</p>
                  <p className="st-note">{project.location}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </main>
  );
}

function ProjectPicture({ project, className, sizes }: { project: Project; className: string; sizes: string }) {
  const image = project.cover || project.heroImages[0] || project.images[0];
  return <div className={`st-pic ${className}`}>{image ? <Image src={image} alt={project.title} fill sizes={sizes} className="object-cover" /> : null}</div>;
}
