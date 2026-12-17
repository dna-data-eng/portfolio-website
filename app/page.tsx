import Header from "@/components/Header";
import Intro from "@/components/Intro";
import Work from "@/components/Work";
import Experience from "@/components/Experience";
import About from "@/components/About";
import Contact from "@/components/Contact";
import { site } from "@/lib/content";

// Server component: the client boundary lives only in Header and CopyEmail.
export default function Home() {
  return (
    <>
      <Header />
      <main id="main" className="mx-auto max-w-page px-6">
        <Intro />
        <Work />
        <Experience />
        <About />
        <Contact />
      </main>
      <footer className="mx-auto max-w-page px-6">
        <div className="flex flex-col gap-2 border-t border-rule py-8 text-sm text-muted sm:flex-row sm:justify-between">
          <p>© 2026 {site.name}</p>
          <p>
            Built with Next.js, TypeScript and Tailwind CSS.{" "}
            <a className="link" href={site.source} target="_blank" rel="noopener noreferrer">
              Source
            </a>
          </p>
        </div>
      </footer>
    </>
  );
}
