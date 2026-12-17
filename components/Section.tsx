import React from "react";

// Editorial two-column layout: a quiet label on the left, content on the right.
export default function Section({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="border-t border-rule py-14 md:py-16">
      <div className="grid gap-6 md:grid-cols-[170px_1fr] md:gap-10">
        <h2 className="label font-normal md:pt-2">{label}</h2>
        <div>{children}</div>
      </div>
    </section>
  );
}
