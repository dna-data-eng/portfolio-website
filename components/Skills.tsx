import React from "react";
import SectionHeader from "./SectionHeader";

const skillCards = [
  {
    icon: "database",
    title: "Databases and SQL",
    items: [
      "PostgreSQL",
      "Joins",
      "Subqueries",
      "CTEs",
      "Views",
      "Indexing",
      "EXPLAIN",
      "Normalization",
      "Backup and restore",
      "Access control",
    ],
  },
  {
    icon: "code",
    title: "Programming and data",
    items: ["Python", "pandas", "ETL fundamentals", "Git and GitHub"],
  },
  {
    icon: "web",
    title: "Web development",
    items: ["HTML", "CSS", "JavaScript", "Bootstrap", "Tailwind CSS"],
  },
  {
    icon: "terminal",
    title: "Systems and tools",
    items: [
      "Linux (Ubuntu, WSL2)",
      "SSH",
      "cron",
      "systemctl",
      "journalctl",
      "VS Code",
      "Vercel",
      "Supabase",
      "Excel",
    ],
  },
];

const learning = [
  "ETL pipelines in Python",
  "Data warehouse and data lake concepts",
  "Docker basics",
  "Bash scripting",
];

export default function Skills() {
  return (
    <section className="px-gutter max-w-container-max mx-auto py-section-gap" id="skills">
      <SectionHeader
        eyebrow="Technical skills"
        title="What I bring to a team"
        description="Hands-on SQL, Python, and web skills, with a careful, verify-first approach to working with data."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {skillCards.map((card) => (
          <div key={card.title} className="card-interactive p-6">
            <div className="flex items-center gap-3 mb-5 pb-4 border-b border-[var(--color-stroke-subtle)]">
              <span className="w-9 h-9 rounded-md bg-[var(--color-brand-subtle)] flex items-center justify-center">
                <span className="material-symbols-outlined text-[var(--color-brand)] text-xl">
                  {card.icon}
                </span>
              </span>
              <h3 className="text-base font-semibold text-[var(--color-fg-primary)]">
                {card.title}
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {card.items.map((item) => (
                <span key={item} className="badge">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="card border-dashed p-6 mt-6 flex flex-col md:flex-row md:items-center gap-4">
        <div className="flex items-center gap-3">
          <span className="w-9 h-9 rounded-md bg-[var(--color-brand-subtle)] flex items-center justify-center">
            <span className="material-symbols-outlined text-[var(--color-brand)] text-xl">
              school
            </span>
          </span>
          <h3 className="text-base font-semibold text-[var(--color-fg-primary)]">
            Currently learning
          </h3>
        </div>
        <div className="flex flex-wrap gap-2 md:ml-4">
          {learning.map((item) => (
            <span key={item} className="badge badge-brand">
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
