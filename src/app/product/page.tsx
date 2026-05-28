import { ImageFrame, Section, Shell } from "@/components/Shell";

const productSurfaces = [
  ["Admin Console", "Govern the company-wide AI workforce, manage approvals, monitor risk, and export evidence.", "03-admin-console-overview.png"],
  ["Worker Workspace", "Help each human understand responsibilities, request scoped agents, and track outcome impact.", "06-worker-workspace.png"],
  ["Agent Request Copilot", "Convert natural language agent requests into responsibility-scoped manifest drafts.", "07-agent-request-copilot.png"],
  ["Agent Manifest Studio", "Compile governed agent instructions, skills, tools, SOD constraints, evidence, and runtime bundles.", "09-manifest-studio.png"],
  ["Outcomes Dashboard", "Track KPI movement and agent contribution at the responsibility level.", "13-outcomes-dashboard.png"],
  ["Audit Packet Explorer", "Export manifest versions, approvals, policy decisions, tool calls, hashes, and receipts.", "15-audit-packet.png"]
];

export default function ProductPage() {
  return (
    <Shell>
      <Section eyebrow="Product" title="From responsibility discovery to governed agents">
        <p className="max-w-3xl text-xl leading-8 text-slateText">
          Pedigree begins with the human organization, discovers responsibility ownership,
          turns responsibilities into manifests, helps workers request scoped agents, and gives
          admins the evidence they need.
        </p>
      </Section>
      <Section title="Product surfaces" compact>
        <div className="grid gap-6">
          {productSurfaces.map(([title, body, image], index) => (
            <article
              key={title}
              className="grid gap-6 rounded-panel border border-line bg-white p-4 shadow-panel lg:grid-cols-[0.9fr_1.1fr] lg:items-center"
            >
              <div className={index % 2 ? "lg:order-2" : ""}>
                <p className="font-mono text-xs font-semibold text-steel">Surface {index + 1}</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight">{title}</h2>
                <p className="mt-4 max-w-xl text-base leading-7 text-slateText">{body}</p>
              </div>
              <ImageFrame src={`/images/generated/${image}`} alt={`${title} screenshot`} />
            </article>
          ))}
        </div>
      </Section>
    </Shell>
  );
}
