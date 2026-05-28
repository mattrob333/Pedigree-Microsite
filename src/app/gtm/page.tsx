import { ButtonLink, ImageFrame, Section, Shell } from "@/components/Shell";
import { workshopWeeks } from "@/lib/data";

const gtmCards = [
  ["CISO buyer", "The CISO faces board pressure, security risk, and accountability questions around agentic AI."],
  ["Workshop structure", "A four-week engagement maps ownership, delegation boundaries, SOD risks, evidence gaps, and agent opportunities."],
  ["Design partners", "Target 3 to 5 enterprises with active AI pilots, mature IAM or GRC programs, and high-risk workflows."],
  ["Conversion path", "Workshop outputs become seed data for Pedigree Govern, then expansion into enforcement and integrations."]
];

export default function GTMPage() {
  return (
    <Shell>
      <Section eyebrow="Go to market" title="A practical wedge for a new category">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="text-xl leading-8 text-slateText">
              Pedigree starts with a paid AI Responsibility Mapping Workshop. That workshop
              creates immediate buyer value and generates the responsibility graph that powers
              the SaaS platform.
            </p>
            <div className="mt-8">
              <ButtonLink href="/downloads">Download GTM docs</ButtonLink>
            </div>
          </div>
          <ImageFrame src="/images/generated/04-responsibility-discovery.png" alt="Responsibility discovery dashboard" />
        </div>
      </Section>
      <Section title="Four-week workshop" compact>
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
      <Section title="GTM operating model" compact>
        <div className="grid gap-4 md:grid-cols-2">
          {gtmCards.map(([title, body]) => (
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
