import { ButtonLink, ImageFrame, MetricCard, Section, Shell } from "@/components/Shell";

const sections = [
  ["Why now", "AI agents are moving from chat into tool-using workflows that touch customer records, finance processes, employee workflows, production systems, and regulated data."],
  ["The missing layer", "Existing systems know people, identities, controls, data, or agents. Pedigree owns the missing object: human-owned responsibility."],
  ["Initial wedge", "The AI Responsibility Mapping Workshop creates immediate buyer value and produces the seed data for Pedigree Govern."],
  ["Moats", "Responsibility graph, context packs, manifest event history, evidence hashes, governance ontology, SOD patterns, and cross-platform integrations."]
];

export default function InvestorPage() {
  return (
    <Shell>
      <Section eyebrow="Investor overview" title="The investment case">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="text-xl leading-8 text-slateText">
              If AI agents become a standard part of enterprise work, companies will need a
              governance layer that knows who owns the work, what can be delegated, what must
              stay human, and what evidence proves compliance.
            </p>
            <div className="mt-8 flex gap-3">
              <ButtonLink href="/downloads">Download materials</ButtonLink>
              <ButtonLink href="/technical" variant="secondary">
                Technical diligence
              </ButtonLink>
            </div>
          </div>
          <ImageFrame src="/images/generated/16-opportunity-map.png" alt="Pedigree opportunity map" />
        </div>
      </Section>
      <Section title="A practical path into a new category" compact>
        <div className="grid gap-4 md:grid-cols-4">
          <MetricCard value="Discover" label="Paid workshop and responsibility graph creation." />
          <MetricCard value="Govern" label="Manifest SaaS, approvals, evidence, and lifecycle workflows." />
          <MetricCard value="Enforce" label="SDKs, gateways, and scoped credential brokerage over time." />
          <MetricCard value="CISO" label="Natural first buyer for board AI risk and accountability." />
        </div>
      </Section>
      <Section title="Investor narrative">
        <div className="grid gap-5 md:grid-cols-2">
          {sections.map(([title, body]) => (
            <article key={title} className="rounded-panel border border-line bg-white p-6 shadow-panel">
              <h3 className="text-xl font-semibold">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-slateText">{body}</p>
            </article>
          ))}
        </div>
      </Section>
    </Shell>
  );
}
