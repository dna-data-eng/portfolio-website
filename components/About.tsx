import Image from "next/image";
import Section from "./Section";
import { stack } from "@/lib/content";

export default function About() {
  return (
    <Section id="about" label="About">
      <div className="grid gap-8 sm:grid-cols-[200px_1fr] sm:gap-10">
        <div className="relative aspect-[4/5] w-full max-w-[200px] overflow-hidden rounded-md border border-rule">
          <Image src="/profile.jpeg" alt="Portrait of Dan Nyarkoh Andoh" fill sizes="200px" className="object-cover" />
        </div>
        <div className="max-w-prose space-y-4">
          <p>
            I’m a Computer Science student at the University of Cape Coast, finishing in 2027. I
            care about databases that are reliable, secure and recoverable, which is why I practise
            role-based access, backup and restore, and query tuning alongside the usual SQL work.
          </p>
          <p>
            I also build front-end sites, and I work in Linux on Ubuntu. I use AI tools like
            Gemini, Claude and Ollama to support learning and speed up routine work, and I verify
            what they produce before I rely on it.
          </p>
        </div>
      </div>

      <h3 className="label mt-12 font-normal">Stack</h3>
      <dl className="mt-4 divide-y divide-rule border-y border-rule">
        {stack.map((row) => (
          <div key={row.label} className="grid gap-1 py-4 sm:grid-cols-[140px_1fr] sm:gap-6">
            <dt className="font-mono text-xs uppercase tracking-widest text-muted sm:pt-1">{row.label}</dt>
            <dd>{row.items}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
