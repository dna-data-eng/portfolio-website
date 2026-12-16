import React from "react";
import SectionHeader from "./SectionHeader";

type Status = "Practised" | "Learning" | "Used at work" | "Planned";

const statusDot: Record<Status, string> = {
  Practised: "bg-[var(--color-brand)]",
  Learning: "bg-[var(--color-warn)]",
  "Used at work": "bg-[var(--color-ok)]",
  Planned: "bg-[var(--color-fg-muted)]",
};

const legend: Status[] = ["Practised", "Learning", "Used at work", "Planned"];

const p = (name: string, status: Status = "Practised") => ({ name, status });

const groups: { title: string; items: { name: string; status: Status }[] }[] = [
  {
    title: "Databases and SQL",
    items: [
      "SQL",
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
    ].map((n) => p(n)),
  },
  {
    title: "Database tools",
    items: [
      p("Supabase"),
      p("pgAdmin"),
      p("psql"),
      p("pg_dump"),
      p("pg_stat_statements"),
      p("Oracle-based core banking", "Used at work"),
    ],
  },
  {
    title: "Programming and data",
    items: [
      p("Python"),
      p("pandas"),
      p("ETL fundamentals"),
      p("Git and GitHub"),
      p("ETL pipelines", "Learning"),
      p("Data warehouse", "Planned"),
      p("Data lake", "Planned"),
    ],
  },
  {
    title: "Web development",
    items: ["HTML", "CSS", "JavaScript", "Bootstrap", "Tailwind CSS", "Next.js and TypeScript"].map(
      (n) => p(n)
    ),
  },
  {
    title: "Systems and tools",
    items: [
      p("Linux (Ubuntu, WSL2)"),
      p("SSH"),
      p("cron"),
      p("systemctl"),
      p("journalctl"),
      p("VS Code"),
      p("Vercel"),
      p("Excel", "Used at work"),
      p("Docker", "Learning"),
      p("Bash scripting", "Learning"),
    ],
  },
];

export default function Skills() {
  return (
    <section className="px-gutter max-w-container-max mx-auto py-section-gap" id="skills">
      <SectionHeader
        title="Skills and tools"
        description="Each item shows how I have used it, so you can see what is practised and what is still ahead."
        className="mb-6"
      />

      <div className="flex flex-wrap gap-x-5 gap-y-2 mb-5">
        {legend.map((status) => (
          <span
            key={status}
            className="font-mono-ui text-xs text-[var(--color-fg-muted)] inline-flex items-center gap-2"
          >
            <span className={`w-2 h-2 rounded-full ${statusDot[status]}`} />
            {status}
          </span>
        ))}
      </div>

      <div className="card overflow-hidden">
        {groups.map((group) => (
          <div
            key={group.title}
            className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-3 md:gap-6 p-5 border-t first:border-t-0 border-[var(--color-stroke-subtle)]"
          >
            <h3 className="text-sm font-semibold text-[var(--color-fg-primary)] md:pt-0.5">
              {group.title}
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {group.items.map((item) => (
                <span key={item.name} className="status-chip">
                  <span className={`w-1.5 h-1.5 rounded-full ${statusDot[item.status]}`} />
                  {item.name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
