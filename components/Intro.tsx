import { getSupabase } from "@/lib/supabase";
import { site } from "@/lib/content";

function documentUrl(file: string): string | null {
  try {
    return getSupabase().storage.from("Documents").getPublicUrl(file).data.publicUrl;
  } catch {
    return null;
  }
}

export default function Intro() {
  const resume = documentUrl("resume.pdf");
  const cv = documentUrl("cv.pdf");

  return (
    <section id="top" className="pb-14 pt-16 md:pb-20 md:pt-24">
      <p className="label mb-6">
        {site.role} · {site.location}
      </p>
      <h1 className="max-w-3xl text-4xl font-semibold leading-[1.1] sm:text-5xl md:text-6xl">
        Hello, I’m Dan. I clean, model and move data with SQL and Python.
      </h1>
      <p className="mt-8 max-w-2xl text-lg text-muted">
        I’m a final-year Computer Science student at the University of Cape Coast. Right now I’m
        building an ETL pipeline for stock price data and practising PostgreSQL administration:
        backups, access control and query tuning.
      </p>
      <p className="mt-4 max-w-2xl">
        Open to data engineering and software internships and entry-level roles, remote, on-site or
        with relocation.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        {resume && (
          <a className="btn-solid" href={resume} target="_blank" rel="noopener noreferrer">
            Résumé (PDF)
          </a>
        )}
        {cv && (
          <a className="btn" href={cv} target="_blank" rel="noopener noreferrer">
            CV (PDF)
          </a>
        )}
        <a className="btn" href={site.github} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        <a className="btn" href={site.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
      </div>
    </section>
  );
}
