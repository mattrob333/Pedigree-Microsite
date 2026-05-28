import { ButtonLink, ImageFrame, Section, Shell } from "@/components/Shell";

const topics = [
  ["Responsibility Layer", "Human accountability is the root. Responsibility is the governance boundary. Agents inherit only delegated task scope."],
  ["Manifest schemas", "Human, Responsibility, Agent, and Audit Manifests are versioned records with integrity fields and lifecycle state."],
  ["Effective Agent Authority", "Authority is the intersection of human authority, responsibility scope, task scope, tool policy, data policy, approvals, SOD, and runtime risk."],
  ["Responsibility Context Packs", "Pedigree governs what context the agent is allowed to know for a specific responsibility."],
  ["Runtime enforcement maturity", "Audit-only, SDK checks, gateway patterns, and scoped credential brokerage form a clear maturity path."],
  ["Evidence integrity", "Manifest hashes, prompt context hashes, tool request hashes, output hashes, and audit event hashes support diligence-grade proof."]
];

export default function TechnicalPage() {
  return (
    <Shell>
      <Section eyebrow="Technical diligence" title="Architecture for governed delegation">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <p className="text-xl leading-8 text-slateText">
              Pedigree's architecture is built around event-sourced manifests, effective authority
              calculation, context packs, evidence hashes, and a runtime enforcement roadmap.
            </p>
            <div className="mt-8">
              <ButtonLink href="/downloads">Open whitepaper</ButtonLink>
            </div>
          </div>
          <ImageFrame src="/images/generated/12-tools-mcp.png" alt="Scoped tool and MCP governance screenshot" />
        </div>
      </Section>
      <Section title="Technical review areas" compact>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {topics.map(([title, body]) => (
            <article key={title} className="rounded-panel border border-line bg-white p-6 shadow-panel">
              <h3 className="text-lg font-semibold">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-slateText">{body}</p>
            </article>
          ))}
        </div>
      </Section>
    </Shell>
  );
}
