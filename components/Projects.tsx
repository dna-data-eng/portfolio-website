import React from "react";
import SectionHeader from "./SectionHeader";

type Project = {
  title: string;
  status?: string;
  description: string;
  tags: string[];
  icon: string;
  liveHref?: string;
  repoHref?: string;
};

const projectList: Project[] = [
  {
    title: "ETL Pipeline for Stock Price Data",
    icon: "account_tree",
    status: "In progress",
    description:
      "Extract stage built: reads and validates a 45,088-row stock price dataset covering 14 symbols. Transform and database load stages are in progress.",
    tags: ["Python", "pandas", "SQL"],
    repoHref: "https://github.com/dna-data-eng/etl-pipeline-sql-python",
  },
  {
    title: "Personal Portfolio Website",
    icon: "web",
    description:
      "Designed and deployed this site, including an API route that logs weather data to Supabase, configured through Vercel environment variables.",
    tags: ["Next.js", "TypeScript", "Supabase", "Vercel"],
    repoHref: "https://github.com/dna-data-eng/portfolio-website",
  },
];

export default function Projects() {
  return (
    <section className="px-gutter max-w-container-max mx-auto py-section-gap" id="projects">
      <SectionHeader
        title="Selected projects"
        description="Database and data work, with a focus on reliability and clear documentation."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {projectList.map((project) => (
          <article key={project.title} className="card-interactive p-6 flex flex-col">
            <div className="flex items-start justify-between gap-3 mb-3">
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-9 h-9 shrink-0 rounded-md bg-[var(--color-brand-subtle)] flex items-center justify-center">
                  <span className="material-symbols-outlined text-[var(--color-brand)] text-xl">
                    {project.icon}
                  </span>
                </span>
                <h3 className="text-base font-semibold text-[var(--color-fg-primary)]">
                  {project.title}
                </h3>
              </div>
              {project.status && (
                <span className="badge badge-brand whitespace-nowrap shrink-0">
                  {project.status}
                </span>
              )}
            </div>
            <p className="text-sm text-[var(--color-fg-secondary)] mb-4 flex-1">
              {project.description}
            </p>
            <div className="flex flex-wrap gap-1.5 mb-4">
              {project.tags.map((tag) => (
                <span key={tag} className="badge">
                  {tag}
                </span>
              ))}
            </div>
            {(project.liveHref || project.repoHref) && (
              <div className="flex gap-5 pt-4 border-t border-[var(--color-stroke-subtle)] text-sm font-medium">
                {project.liveHref && (
                  <a className="link-brand" href={project.liveHref}>
                    View live
                  </a>
                )}
                {project.repoHref && (
                  <a
                    className="link-brand"
                    href={project.repoHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                )}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
