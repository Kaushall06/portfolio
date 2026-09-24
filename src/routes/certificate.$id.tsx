import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Download, ExternalLink } from "lucide-react";


import { Button } from "@/components/ui/button";
import { certifications } from "@/data/portfolio";

export const Route = createFileRoute("/certificate/$id")({
  head: ({ params }) => {
    const cert = certifications.find((c) => c.id === params.id);
    const title = cert ? `${cert.title} — Kaushal Bhalerao` : "Certificate — Kaushal Bhalerao";
    const description = cert
      ? `${cert.title} issued by ${cert.issuer}, ${cert.issued}.`
      : "Certificate viewer for Kaushal Bhalerao's credentials.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary" },
      ],
    };
  },
  component: CertificatePage,
});

function CertificatePage() {
  const { id } = Route.useParams();
  const cert = certifications.find((c) => c.id === id);
  const fileUrl = cert?.fileUrl;
  const [fileStatus, setFileStatus] = useState<"checking" | "ok" | "missing">("checking");

  useEffect(() => {
    if (!fileUrl) return;
    let active = true;
    fetch(fileUrl, { method: "GET", headers: { Range: "bytes=0-0" } })
      .then((res) => {
        const type = res.headers.get("content-type") ?? "";
        const ok = res.ok && !type.includes("text/html");
        if (active) setFileStatus(ok ? "ok" : "missing");
      })
      .catch(() => active && setFileStatus("missing"));
    return () => {
      active = false;
    };
  }, [fileUrl]);

  if (!cert?.fileUrl) {

    return (
      <main className="grid min-h-screen place-items-center bg-background px-6 text-center">
        <div>
          <h1 className="text-2xl font-semibold">Certificate not available</h1>
          <p className="mt-2 text-muted-foreground">
            This certificate file could not be found.
          </p>
          <Button asChild className="mt-6">
            <Link to="/" hash="certifications">
              <ArrowLeft aria-hidden="true" /> Back to portfolio
            </Link>
          </Button>
        </div>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen flex-col bg-background">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-background px-4 py-3 sm:px-6">
        <Button asChild variant="ghost">
          <Link to="/" hash="certifications">
            <ArrowLeft aria-hidden="true" /> Back to portfolio
          </Link>
        </Button>
        <div className="flex flex-wrap gap-2">
          {cert.verifyUrl ? (
            <Button asChild variant="outline">
              <a href={cert.verifyUrl} target="_blank" rel="noreferrer">
                <ExternalLink aria-hidden="true" /> Verify
              </a>
            </Button>
          ) : null}
          <Button asChild>
            <a href={cert.fileUrl} download>
              <Download aria-hidden="true" /> Download PDF
            </a>
          </Button>
        </div>
      </header>

      {fileStatus === "missing" ? (
        <div className="grid flex-1 place-items-center px-6 py-20 text-center">
          <div className="max-w-md">
            <h1 className="font-display text-2xl">PDF file not found</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Expected file <code className="font-mono">{cert.fileUrl}</code> is missing from the{" "}
              <code className="font-mono">public/</code> folder of this checkout. Pull the latest
              code (the PDFs are committed under <code className="font-mono">public/certs/</code>)
              and restart the dev server.
            </p>
            {cert.verifyUrl ? (
              <Button asChild className="mt-6">
                <a href={cert.verifyUrl} target="_blank" rel="noreferrer">
                  <ExternalLink aria-hidden="true" /> Verify online instead
                </a>
              </Button>
            ) : null}
          </div>
        </div>
      ) : (
        <iframe
          src={cert.fileUrl}
          title={cert.title}
          className="min-h-[calc(100vh-65px)] w-full flex-1 border-0"
        />
      )}

    </main>
  );
}
