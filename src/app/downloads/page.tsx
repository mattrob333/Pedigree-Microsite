import { CopyMarkdownButton } from "@/components/CopyMarkdownButton";
import { ButtonLink, Section, Shell } from "@/components/Shell";
import { docs } from "@/lib/data";

const groupOrder = ["Start Here", "Investor", "Product", "Technical", "GTM", "Visuals", "Root"];

export default function DownloadsPage() {
  return (
    <Shell>
      <Section eyebrow="Document library" title="Documents and downloads">
        <p className="max-w-3xl text-xl leading-8 text-slateText">
          Download the investor, product, technical, and GTM materials. Each document is
          available as Markdown and PDF, with one-click Markdown copy.
        </p>
      </Section>
      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="mb-8 rounded-panel border border-line bg-white p-5 shadow-panel">
            <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-center">
              <div>
                <h2 className="text-xl font-semibold">Download manifest</h2>
                <p className="mt-2 text-sm text-slateText">
                  The app also exposes a generated JSON manifest for all document assets.
                </p>
              </div>
              <ButtonLink href="/downloads/documents.json" variant="secondary">
                Open JSON manifest
              </ButtonLink>
            </div>
          </div>
          {groupOrder.map((group) => {
            const groupDocs = docs.filter((doc) => doc.category === group);
            if (!groupDocs.length) return null;
            return (
              <div key={group} className="mb-10">
                <h2 className="mb-4 text-2xl font-semibold tracking-tight">{group}</h2>
                <div className="grid gap-4 lg:grid-cols-2">
                  {groupDocs.map((doc) => (
                    <article key={doc.id} className="rounded-panel border border-line bg-white p-5 shadow-panel">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-steel">
                            {doc.audience}
                          </p>
                          <h3 className="mt-2 text-xl font-semibold">{doc.title}</h3>
                        </div>
                        <span className="rounded-panel bg-mist px-2 py-1 text-xs font-semibold text-slateText">
                          {doc.category}
                        </span>
                      </div>
                      <p className="mt-3 text-sm leading-6 text-slateText">{doc.summary}</p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        <a
                          href={doc.pdfPath}
                          className="rounded-panel bg-ink px-3 py-2 text-xs font-semibold text-white transition duration-300 hover:bg-charcoal"
                        >
                          PDF
                        </a>
                        <a
                          href={doc.markdownPath}
                          className="rounded-panel border border-line px-3 py-2 text-xs font-semibold text-slateText transition duration-300 hover:border-steel hover:text-ink"
                        >
                          Markdown
                        </a>
                        <CopyMarkdownButton path={doc.markdownPath} />
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </Shell>
  );
}
