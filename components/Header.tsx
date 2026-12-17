"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { site } from "@/lib/content";

const links = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export default function Header() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const sections = links
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-paper">
      <nav aria-label="Main" className="mx-auto flex max-w-page items-center justify-between px-6 py-3">
        <a href="#top" aria-label={`${site.name}, back to top`} title={site.name} className="rounded-full">
          <Image
            src="/logo.jpg"
            alt=""
            width={40}
            height={40}
            priority
            className="h-10 w-10 rounded-full border border-rule object-cover transition-colors hover:border-accent"
          />
        </a>
        <ul className="flex gap-4 text-sm sm:gap-6">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                aria-current={active === l.id ? "location" : undefined}
                className={`transition-colors hover:text-accent ${
                  active === l.id ? "text-accent" : "text-muted"
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
