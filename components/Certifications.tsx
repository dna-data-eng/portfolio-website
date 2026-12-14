import React from "react";
import SectionHeader from "./SectionHeader";

type Certification = {
  icon: string;
  title: string;
  subtitle: string;
  status: string;
  detail: string;
  href?: string;
};

// To show a "View credential" button, add an href with the verification link or
// a file path under /public (for example "/certificates/hackerrank-sql-basic.pdf").
const items: Certification[] = [
  {
    icon: "workspace_premium",
    title: "HackerRank SQL (Advanced)",
    subtitle: "HackerRank skills certification",
    status: "Earned",
    detail: "Covers query optimization, indexing, window functions, and pivots in SQL.",
    href: "https://www.hackerrank.com/certificates/2ef314d48009",
  },
  {
    icon: "workspace_premium",
    title: "HackerRank SQL (Intermediate)",
    subtitle: "HackerRank skills certification",
    status: "Earned",
    detail: "Covers complex joins, unions, and subqueries.",
    href: "https://www.hackerrank.com/certificates/fbda38f21931",
  },
  {
    icon: "workspace_premium",
    title: "HackerRank SQL (Basic)",
    subtitle: "HackerRank skills certification",
    status: "Earned",
    detail: "Covers simple queries, relationships, and aggregators.",
    href: "https://www.hackerrank.com/certificates/a88c09049b81",
  },
  {
    icon: "school",
    title: "Introduction to SQL",
    subtitle: "DataCamp course certificate",
    status: "Earned",
    detail: "Foundations of querying relational databases with SQL.",
  },
  {
    icon: "workspace_premium",
    title: "Google AI Professional",
    subtitle: "Google certificate on Coursera",
    status: "Earned",
    detail: "Professional certificate in applied AI, shared through Coursera.",
    href: "https://coursera.org/share/ca15e883da6a3a4695bbf5167e3b512f",
  },
];

export default function Certifications() {
  return (
    <section className="px-gutter max-w-container-max mx-auto py-section-gap" id="certifications">
      <SectionHeader
        eyebrow="Certifications & training"
        title="Credentials and training"
        description="Credentials I have earned. More will be added as I complete them."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item) => (
          <article key={item.title} className="card-interactive p-6">
            <div className="flex items-start justify-between gap-3 mb-4">
              <span className="w-10 h-10 rounded-md bg-[var(--color-brand-subtle)] flex items-center justify-center">
                <span className="material-symbols-outlined text-[var(--color-brand)]">
                  {item.icon}
                </span>
              </span>
              <span className="badge badge-brand">{item.status}</span>
            </div>
            <h3 className="text-lg font-semibold text-[var(--color-fg-primary)]">{item.title}</h3>
            <p className="text-sm text-[var(--color-brand)] mt-0.5 mb-3">{item.subtitle}</p>
            <p className="text-sm text-[var(--color-fg-secondary)] leading-relaxed">
              {item.detail}
            </p>
            {item.href && (
              <a
                className="btn-secondary text-xs py-2 mt-5 w-full"
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                View credential
              </a>
            )}
          </article>
        ))}

        <div className="card border-dashed p-6 flex flex-col items-center justify-center text-center gap-2 min-h-[200px]">
          <span className="material-symbols-outlined text-[var(--color-fg-muted)] text-3xl">
            add_circle
          </span>
          <p className="text-sm text-[var(--color-fg-muted)] max-w-[220px]">
            More certificates will be added here as I earn them.
          </p>
        </div>
      </div>
    </section>
  );
}
