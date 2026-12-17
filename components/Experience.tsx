import Section from "./Section";
import { experience, credentials } from "@/lib/content";

export default function Experience() {
  return (
    <Section id="experience" label="Experience">
      <ol className="space-y-10">
        {experience.map((job) => (
          <li key={job.role} className="grid gap-1 sm:grid-cols-[120px_1fr] sm:gap-6">
            <p className="font-mono text-xs text-muted sm:pt-1.5">{job.period}</p>
            <div>
              <h3 className="text-xl font-semibold">{job.role}</h3>
              <p className="text-accent">{job.org}</p>
              <p className="mt-2 max-w-prose text-muted">{job.note}</p>
            </div>
          </li>
        ))}
      </ol>

      <h3 className="label mt-14 font-normal">Credentials</h3>
      <ul className="mt-4 divide-y divide-rule border-y border-rule">
        {credentials.map((c) => (
          <li key={c.title}>
            <a
              className="flex items-center justify-between py-3 transition-colors hover:text-accent"
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>{c.title}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
