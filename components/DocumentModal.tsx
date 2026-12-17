"use client";

import React, { useEffect, useRef } from "react";
import PDFViewerClient from "./PDFViewerClient";

interface DocumentModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: "cv" | "resume";
  fileUrl: string;
}

export default function DocumentModal({ isOpen, onClose, type, fileUrl }: DocumentModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocusRef.current?.focus();
    };
  }, [isOpen, onClose]);

  const handleDownload = async () => {
    if (!fileUrl) return;
    try {
      const response = await fetch(fileUrl);
      if (!response.ok) throw new Error(`Document download failed (${response.status}).`);

      const blob = await response.blob();
      const objectUrl = window.URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = objectUrl;
      anchor.download = type === "cv" ? "CV.pdf" : "Resume.pdf";
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      window.setTimeout(() => window.URL.revokeObjectURL(objectUrl), 1000);
    } catch (error) {
      console.error("Document download failed:", error);
    }
  };

  if (!isOpen) return null;

  const docTitle = type === "cv" ? "DAN_ANDOH_CV.PDF" : "DAN_ANDOH_RESUME.PDF";

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#0a0a0a]/80 backdrop-blur-md">
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="document-dialog-title"
        className="bg-[#111111] border border-[#1f1f1f] w-full max-w-4xl max-h-[85vh] flex flex-col relative"
      >
        <button
          ref={closeButtonRef}
          type="button"
          className="absolute -top-10 right-0 text-[#888888] hover:text-[var(--color-brand)] flex items-center gap-2 font-metric-lg text-xs tracking-widest"
          onClick={onClose}
        >
          CLOSE <span className="material-symbols-outlined text-sm" aria-hidden="true">close</span>
        </button>
        <div className="p-4 border-b border-[#1f1f1f] flex justify-between items-center bg-[#0d0e0f]">
          <div className="flex items-center gap-4">
            <span className="material-symbols-outlined text-[var(--color-brand)]" aria-hidden="true">picture_as_pdf</span>
            <span id="document-dialog-title" className="font-metric-lg text-sm text-[#e3e2e2]">{docTitle}</span>
          </div>
          <button
            type="button"
            onClick={handleDownload}
            aria-label={`Download ${type === "cv" ? "CV" : "resume"} as PDF`}
            className="p-2 hover:bg-[#1f2020] text-[#888888] hover:text-[var(--color-brand)] transition-colors"
          >
            <span className="material-symbols-outlined text-sm" aria-hidden="true">download</span>
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-6 bg-[#0a0a0a] flex flex-col items-center">
          <PDFViewerClient fileUrl={fileUrl} title={docTitle} />
        </div>
      </div>
    </div>
  );
}
