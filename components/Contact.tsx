import Section from "./Section";
import CopyEmail from "./CopyEmail";
import { site } from "@/lib/content";

export default function Contact() {
  return (
    <Section id="contact" label="Contact">
      <p className="max-w-prose text-lg">
        Have a role, a project or a question? Email me directly. I usually reply within a few days.
      </p>
      <a
        className="mt-6 inline-block break-all font-serif text-3xl font-semibold underline decoration-rule underline-offset-8 transition-colors hover:text-accent hover:decoration-accent sm:text-4xl"
        href={`mailto:${site.email}`}
      >
        {site.email}
      </a>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <CopyEmail email={site.email} />
        <a className="btn" href={site.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
        <a className="btn" href={site.github} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
      </div>
    </Section>
  );
}
