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

// To show a "View credential" link, add an href with the verification link or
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
        title="Credentials and training"
        description="Credentials I have earned. More will be added as I complete them."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {items.map((item) => (
          <article key={item.title} className="card-interactive p-5 flex gap-4">
            <span className="w-9 h-9 shrink-0 rounded-md bg-[var(--color-brand-subtle)] flex items-center justify-center">
              <span className="material-symbols-outlined text-[var(--color-brand)] text-xl">
                {item.icon}
              </span>
            </span>
            <div className="min-w-0">
              <h3 className="text-base font-semibold text-[var(--color-fg-primary)]">
                {item.title}
              </h3>
              <p className="text-xs text-[var(--color-fg-muted)] mb-2">{item.subtitle}</p>
              <p className="text-sm text-[var(--color-fg-secondary)]">{item.detail}</p>
              {item.href && (
                <a
                  className="link-brand inline-block text-sm font-medium mt-3"
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View credential
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
