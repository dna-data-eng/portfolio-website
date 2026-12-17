"use client";

interface PDFViewerProps {
  fileUrl: string;
  title: string;
}

export default function PDFViewerClient({ fileUrl, title }: PDFViewerProps) {
  if (!fileUrl) {
    return (
      <div className="text-secondary font-code-md text-xs py-8 text-center" role="status">
        Document URL not found.
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col items-center">
      <iframe
        src={fileUrl}
        className="w-full border border-[#1f1f1f]"
        style={{ height: "65vh", background: "#0a0a0a" }}
        title={`Preview of ${title}`}
      />
      <p className="sr-only">If the document preview does not load, use the download button to access the PDF.</p>
    </div>
  );
}
