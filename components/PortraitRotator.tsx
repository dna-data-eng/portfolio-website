"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

type Portrait = { src: string; alt: string };

// Time each photo stays on screen. Change this number to rotate faster or slower.
const INTERVAL_MS = 6000;

export default function PortraitRotator({ portraits }: { portraits: Portrait[] }) {
  const [failed, setFailed] = useState<string[]>([]);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  // Photos whose file is missing are dropped instead of showing a broken image.
  const shown = portraits.filter((p) => !failed.includes(p.src));
  const current = shown.length ? index % shown.length : 0;
  const canRotate = shown.length > 1;

  useEffect(() => {
    if (!canRotate || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setIndex((i) => i + 1), INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [canRotate, paused]);

  if (shown.length === 0) return null;

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-md border border-rule">
        {shown.map((p, i) => (
          <Image
            key={p.src}
            src={p.src}
            alt={p.alt}
            fill
            sizes="200px"
            priority={i === 0}
            aria-hidden={i !== current}
            onError={() => setFailed((f) => (f.includes(p.src) ? f : [...f, p.src]))}
            className={`object-cover transition-opacity duration-700 ${
              i === current ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>

      {canRotate && (
        <div className="mt-3 flex gap-2" role="group" aria-label="Choose photo">
          {shown.map((p, i) => (
            <button
              key={p.src}
              type="button"
              aria-label={`Show photo ${i + 1} of ${shown.length}`}
              aria-current={i === current}
              onClick={() => setIndex(i)}
              className={`h-2 w-6 rounded-full transition-colors ${
                i === current ? "bg-accent" : "bg-rule hover:bg-muted"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
