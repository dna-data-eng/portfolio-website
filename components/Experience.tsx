import React from "react";
import SectionHeader from "./SectionHeader";

const experiences = [
  {
    role: "IT Intern",
    company: "Agricultural Development Bank Ghana, Cape Coast",
    period: "September 2025 (1 month)",
    type: "Internship",
    highlights: [
      "Supported customers with account registration and loan applications, and looked up account details in the bank's Oracle-based core banking system.",
      "Filtered, sorted, and checked customer records in Excel for errors.",
    ],
  },
  {
    role: "Large Format Printing Operator",
    company: "Vision Publicity",
    period: "April 2022 to Present",
    type: "Vacation work",
    highlights: [
      "Operate large-format printers to produce banners and stickers for clients.",
      "Worked at the shop from April 2022 until January 2024, and have returned during every university vacation since.",
    ],
  },
];

export default function Experience() {
  return (
    <section className="px-gutter max-w-container-max mx-auto py-section-gap" id="experience">
      <SectionHeader
        eyebrow="Experience"
        title="Where I have worked"
        description="Work experience in banking and print production, with a focus on accuracy and reliability."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {experiences.map((job) => (
          <article key={`${job.company}-${job.role}`} className="card-interactive p-6 flex flex-col">
            <div className="flex flex-col gap-3 mb-5">
              <div>
                <h3 className="text-base font-semibold text-[var(--color-fg-primary)]">
                  {job.role}
                </h3>
                <p className="text-sm text-[var(--color-brand)] mt-0.5">{job.company}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="badge badge-brand">{job.type}</span>
                <span className="font-mono-ui text-xs text-[var(--color-fg-muted)]">{job.period}</span>
              </div>
            </div>
            <ul className="space-y-2">
              {job.highlights.map((item) => (
                <li
                  key={item}
                  className="text-sm text-[var(--color-fg-secondary)] leading-relaxed pl-4 relative before:content-[''] before:absolute before:left-0 before:top-[0.6em] before:w-1.5 before:h-1.5 before:rounded-full before:bg-[var(--color-brand)]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
