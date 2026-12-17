"use client";

import React, { useState } from "react";
import SectionHeader from "./SectionHeader";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [draftOpened, setDraftOpened] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const { name, email, message } = formData;
    const subject = encodeURIComponent(`Portfolio message from ${name.trim()}`);
    const body = encodeURIComponent(`Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`);

    window.location.href = `mailto:ynyarkoh1@gmail.com?subject=${subject}&body=${body}`;
    setDraftOpened(true);
  };

  const infoItems = [
    { label: "Status", value: "Open to opportunities", highlight: true },
    { label: "Location", value: "Cape Coast, Ghana 🇬🇭" },
    { label: "Focus", value: "Data Engineering" },
    { label: "Open to", value: "Remote, on-site, or relocation" },
  ];

  return (
    <section className="px-gutter max-w-container-max mx-auto py-section-gap" id="contact">
      <SectionHeader
        eyebrow="Contact"
        title="Let's work together"
        description="Have a role, project, or question? Send a message. I typically respond within a few days."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="space-y-6">
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-[var(--color-fg-primary)] mb-5">Get in touch</h3>
            <dl className="space-y-4">
              {infoItems.map((item) => (
                <div key={item.label}>
                  <dt className="text-xs font-medium text-[var(--color-fg-muted)] mb-1">{item.label}</dt>
                  <dd className={`text-sm ${item.highlight ? "text-[var(--color-brand)] font-medium" : "text-[var(--color-fg-secondary)]"}`}>
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="flex gap-3">
            <a href="https://github.com/dna-data-eng" target="_blank" rel="noopener noreferrer" className="btn-secondary flex-1">
              <span className="material-symbols-outlined text-base" aria-hidden="true">code</span>
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/dan-nyarkoh-andoh" target="_blank" rel="noopener noreferrer" className="btn-secondary flex-1">
              <span className="material-symbols-outlined text-base" aria-hidden="true">person</span>
              LinkedIn
            </a>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="card p-6 space-y-5">
          <div>
            <label htmlFor="contact-name" className="block text-sm font-medium text-[var(--color-fg-primary)] mb-2">Your name</label>
            <input id="contact-name" name="name" type="text" required maxLength={100} autoComplete="name" placeholder="Jane Smith"
              value={formData.name} onChange={(event) => setFormData({ ...formData, name: event.target.value })} className="input-field" />
          </div>
          <div>
            <label htmlFor="contact-email" className="block text-sm font-medium text-[var(--color-fg-primary)] mb-2">Email address</label>
            <input id="contact-email" name="email" type="email" required maxLength={254} autoComplete="email" placeholder="you@company.com"
              value={formData.email} onChange={(event) => setFormData({ ...formData, email: event.target.value })} className="input-field" />
          </div>
          <div>
            <label htmlFor="contact-message" className="block text-sm font-medium text-[var(--color-fg-primary)] mb-2">Message</label>
            <textarea id="contact-message" name="message" required maxLength={5000} rows={5} placeholder="Tell me about the role or project you have in mind..."
              value={formData.message} onChange={(event) => setFormData({ ...formData, message: event.target.value })} className="input-field resize-none" />
          </div>
          <button type="submit" className="btn-primary w-full">
            Open email draft
            <span className="material-symbols-outlined text-base" aria-hidden="true">send</span>
          </button>
          {draftOpened && (
            <p className="text-sm text-[var(--color-brand)] text-center" role="status">
              Your email app should open with a draft. Review it and send it from your email app.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
