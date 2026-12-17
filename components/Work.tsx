import Section from "./Section";
import { work, type LogLine } from "@/lib/content";

const tone: Record<LogLine["kind"], string> = {
  cmd: "text-[#d8dde6]",
  out: "pl-4 text-[#8a93a3]",
  ok: "text-[#5fd3a8]",
  err: "text-[#f28b82]",
};

export default function Work() {
  return (
    <Section id="work" label="Selected work">
      <div className="space-y-14">
        {work.map((item) => (
          <article key={item.title}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h3 className="text-2xl font-semibold">{item.title}</h3>
              <span className="label">{item.status}</span>
            </div>
            <p className="mt-3 max-w-prose text-muted">{item.summary}</p>
            <ul className="mt-4 max-w-prose list-disc space-y-1.5 pl-5 marker:text-accent">
              {item.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>

            {item.log && (
              <figure className="mt-6">
                <div className="overflow-x-auto rounded-md bg-[#12161c] p-4 font-mono text-[13px] leading-relaxed">
                  {item.log.map((line, i) => (
                    <p key={i} className={`whitespace-pre-wrap break-words ${tone[line.kind]}`}>
                      {line.kind === "cmd" && <span className="mr-2 text-[#5fd3a8]">$</span>}
                      {line.kind === "ok" && <span className="mr-2">✓</span>}
                      {line.kind === "err" && <span className="mr-2">✗</span>}
                      {line.text}
                    </p>
                  ))}
                </div>
                <figcaption className="mt-2 text-xs text-muted">
                  Excerpt from my practice lab log.
                </figcaption>
              </figure>
            )}

            <p className="mt-5 font-mono text-xs text-muted">{item.stack.join(" · ")}</p>
            {item.href && (
              <a className="link mt-3 inline-block text-sm font-medium" href={item.href} target="_blank" rel="noopener noreferrer">
                View source on GitHub
              </a>
            )}
          </article>
        ))}
      </div>
    </Section>
  );
}
