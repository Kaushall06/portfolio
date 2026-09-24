import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Download } from "lucide-react";

import { Button } from "@/components/ui/button";
import { personalInfo } from "@/data/portfolio";

const title = "Resume — Kaushal Bhalerao";
const description =
  "View or download Kaushal Bhalerao's frontend development and UI/UX resume.";

export const Route = createFileRoute("/resume")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ResumePage,
});

function ResumePage() {
  return (
    <main className="flex min-h-screen flex-col bg-background">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-background px-4 py-3 sm:px-6">
        <Button asChild variant="ghost">
          <Link to="/" hash="resume">
            <ArrowLeft aria-hidden="true" /> Back to portfolio
          </Link>
        </Button>
        <Button asChild>
          <a href={personalInfo.resumeUrl} download="Kaushal_Bhalerao_Resume.pdf">
            <Download aria-hidden="true" /> Download PDF
          </a>
        </Button>
      </header>

      <iframe
        src={personalInfo.resumeUrl}
        title="Kaushal Bhalerao resume"
        className="min-h-[calc(100vh-65px)] w-full flex-1 border-0"
      />
    </main>
  );
}