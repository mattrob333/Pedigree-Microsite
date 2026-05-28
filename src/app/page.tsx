import { ButtonLink, ImageFrame, MetricCard, Section, Shell } from "@/components/Shell";
import { chain, problemCards, productSequence, screenAssets, workshopWeeks } from "@/lib/data";

export default function HomePage() {
  return (
    <Shell>
      <section className="page-grid border-b border-line bg-white">
        <div className="mx-auto grid min-h-[calc(100dvh-7rem)] max-w-7xl gap-10 px-4 py-14 md:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="reveal">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-steel">
              Private investor microsite
            </p>
            <h1 className="max-w-4xl text-5xl font-semibold leading-[1.02] tracking-tight md:text-7xl">
              The Responsibility Layer for AI Agent Governance
            </h1>
            <p className="mt-6 max-w-2xl text-xl leading-8 text-slateText">
              Pedigree maps which human-owned responsibilities are delegated to AI agents,
              governs those delegations with manifests and evidence, and builds toward runtime
              scope enforcement.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/investor">Read the Investor Overview</ButtonLink>
              <ButtonLink href="/screens" variant="secondary">
                Explore Product Screens
              </ButtonLink>
            </div>
            <ul className="mt-8 grid gap-3 text-sm text-slateText sm:grid-cols-2">
              {[
                "Map humans, responsibilities, agents, tools, approvals, and evidence.",
                "Start with a paid AI Responsibility Mapping Workshop.",
                "Convert responsibility maps into manifests and audit packets.",
                "Expand into runtime enforcement through SDKs and gateways."
              ].map((item) => (
                <li key={item} className="rounded-panel border border-line bg-mist p-4">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <ImageFrame src="/images/generated/01-homepage-hero-diagram.png" alt="Pedigree responsibility chain diagram" />
        </div>
      </section>

      <Section title="AI agents are doing real work. Enterprise governance was not built for delegated AI work.">
        <div className="grid gap-4 md:grid-cols-5">
          {problemCards.map(([title, body]) => (
            <article key={title} className="rounded-panel border border-line bg-white p-5 shadow-panel">
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-slateText">{body}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section eyebrow="Core insight" title="The missing unit is responsibility.">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="max-w-2xl text-lg leading-8 text-slateText">
              A job is too broad. A task is too narrow. A responsibility is the durable
              business outcome that remains accountable to a human and the enterprise.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <MetricCard value="Job" label="Too broad to scope agent authority." />
              <MetricCard value="Task" label="Too narrow to carry accountability." />
              <MetricCard value="Responsibility" label="The right unit for governed delegation." />
            </div>
          </div>
          <div className="rounded-panel border border-line bg-white p-6 shadow-soft">
            <div className="grid gap-3">
              {chain.map((item, index) => (
                <div key={item} className="flex items-center gap-3">
                  <span className="grid h-8 w-8 place-items-center rounded-panel bg-steel/10 font-mono text-xs font-semibold text-steel">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="rounded-panel border border-line bg-mist px-4 py-3 text-sm font-semibold text-ink">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section title="Discover. Govern. Enforce.">
        <div className="grid gap-5 md:grid-cols-3">
          {productSequence.map((item) => (
            <article key={item.title} className="rounded-panel border border-line bg-white p-6 shadow-panel">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal">{item.label}</p>
              <h3 className="mt-3 text-2xl font-semibold">{item.title}</h3>
              <p className="mt-4 text-sm leading-6 text-slateText">{item.body}</p>
              <ul className="mt-5 space-y-2 text-sm text-slateText">
                {item.proof.map((proof) => (
                  <li key={proof}>✓ {proof}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>

      <Section title="Start with the AI Responsibility Mapping Workshop.">
        <div className="grid gap-4 md:grid-cols-4">
          {workshopWeeks.map(([week, title, output]) => (
            <article key={week} className="rounded-panel border border-line bg-white p-5 shadow-panel">
              <p className="font-mono text-xs font-semibold text-steel">{week}</p>
              <h3 className="mt-3 font-semibold">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-slateText">{output}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section title="A visual operating system for governed AI work.">
        <div className="grid gap-5 lg:grid-cols-3">
          {screenAssets.slice(2, 8).map(([file, title, description]) => (
            <article key={file} className="rounded-panel border border-line bg-white p-3 shadow-panel">
              <img
                src={`/images/generated/${file}`}
                alt={`${title} screenshot`}
                className="aspect-video w-full rounded-[6px] object-cover"
              />
              <div className="p-3">
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slateText">{description}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section title="Pedigree starts where other systems stop.">
        <div className="grid gap-4 md:grid-cols-6">
          {["HRIS knows people", "IAM knows access", "NHI knows credentials", "GRC knows controls", "AI platforms know agents", "Pedigree knows delegated responsibility"].map(
            (item, index) => (
              <div
                key={item}
                className={`rounded-panel border p-5 text-sm font-semibold shadow-panel ${
                  index === 5 ? "border-steel bg-ink text-white" : "border-line bg-white text-ink"
                }`}
              >
                {item}
              </div>
            )
          )}
        </div>
      </Section>

      <section className="bg-ink px-4 py-16 text-white md:px-6 md:py-24">
        <div className="mx-auto max-w-7xl">
          <h2 className="max-w-4xl text-4xl font-semibold tracking-tight md:text-6xl">
            The future of AI governance starts with the human responsibility the agent is extending.
          </h2>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/downloads" variant="secondary">
              Enter Document Library
            </ButtonLink>
          </div>
        </div>
      </section>
    </Shell>
  );
}
