import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const outDir = path.join(process.cwd(), "public", "images", "generated");
fs.mkdirSync(outDir, { recursive: true });

const W = 1600;
const H = 900;
const c = {
  ink: "#07152C",
  deep: "#030B1D",
  steel: "#2F6F8F",
  teal: "#2F8C7E",
  green: "#15803D",
  amber: "#B7791F",
  red: "#B42318",
  slate: "#64748B",
  line: "#DDE6EE",
  bg: "#F7FAFC",
  white: "#FFFFFF"
};

function esc(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function text(value, x, y, size = 28, fill = c.ink, weight = 600, extra = "") {
  return `<text x="${x}" y="${y}" font-family="Aptos, Segoe UI, Arial" font-size="${size}" font-weight="${weight}" fill="${fill}" ${extra}>${esc(value)}</text>`;
}

function rect(x, y, w, h, fill = c.white, stroke = c.line, r = 12, extra = "") {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" ${extra}/>`;
}

function pill(label, x, y, fill, color = c.white) {
  const width = Math.max(90, label.length * 8 + 28);
  return `${rect(x, y, width, 30, fill, fill, 7)}${text(label, x + 14, y + 21, 14, color, 700)}`;
}

function base(title, subtitle = "") {
  return `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="18" stdDeviation="24" flood-color="#07152C" flood-opacity="0.12"/>
    </filter>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#DDE6EE" stroke-width="1" opacity="0.65"/>
    </pattern>
  </defs>
  <rect width="${W}" height="${H}" fill="${c.bg}"/>
  <rect width="${W}" height="${H}" fill="url(#grid)" opacity="0.65"/>
  ${text(title, 72, 92, 42, c.ink, 700)}
  ${subtitle ? text(subtitle, 72, 130, 20, c.slate, 500) : ""}`;
}

function dashboardBase(title, subtitle = "") {
  return `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="18" stdDeviation="24" flood-color="#07152C" flood-opacity="0.12"/>
    </filter>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#DDE6EE" stroke-width="1" opacity="0.65"/>
    </pattern>
  </defs>
  <rect width="${W}" height="${H}" fill="${c.bg}"/>
  <rect width="${W}" height="${H}" fill="url(#grid)" opacity="0.65"/>
  ${text(title, 340, 92, 42, c.ink, 700)}
  ${subtitle ? text(subtitle, 340, 130, 20, c.slate, 500) : ""}`;
}

function sidebar(items = []) {
  return `${rect(42, 42, 260, 816, c.deep, c.deep, 16)}
    ${text("Pedigree", 78, 102, 30, c.white, 700)}
    ${text("Responsibility OS", 78, 132, 15, "#A9C3D0", 500)}
    ${items
      .map((item, i) => {
        const y = 186 + i * 52;
        const active = i === 0;
        return `${rect(66, y - 26, 210, 38, active ? "#14314A" : "transparent", active ? "#14314A" : "transparent", 8)}
        <circle cx="86" cy="${y - 7}" r="5" fill="${active ? c.teal : "#78909C"}"/>
        ${text(item, 104, y - 1, 16, active ? c.white : "#B8C7D0", active ? 700 : 500)}`;
      })
      .join("")}`;
}

function statCards(stats, x = 340, y = 160) {
  return stats
    .map(([label, value, tone], i) => {
      const col = i % 3;
      const row = Math.floor(i / 3);
      const sx = x + col * 260;
      const sy = y + row * 118;
      const color = tone === "green" ? c.green : tone === "amber" ? c.amber : tone === "red" ? c.red : c.steel;
      return `${rect(sx, sy, 230, 90, c.white, c.line, 12, 'filter="url(#shadow)"')}
        ${text(value, sx + 18, sy + 38, 26, color, 800)}
        ${text(label, sx + 18, sy + 66, 15, c.slate, 600)}`;
    })
    .join("");
}

function panel(title, x, y, w, h, lines = []) {
  return `${rect(x, y, w, h, c.white, c.line, 12, 'filter="url(#shadow)"')}
  ${text(title, x + 22, y + 38, 22, c.ink, 700)}
  ${lines
    .map((line, i) => {
      const yy = y + 74 + i * 38;
      return `<circle cx="${x + 28}" cy="${yy - 6}" r="5" fill="${i % 3 === 0 ? c.teal : i % 3 === 1 ? c.amber : c.steel}"/>${text(line, x + 46, yy, 16, c.slate, 600)}`;
    })
    .join("")}`;
}

function table(title, x, y, w, h, headers, rows) {
  const cols = headers.length;
  const cw = w / cols;
  return `${rect(x, y, w, h, c.white, c.line, 12, 'filter="url(#shadow)"')}
  ${text(title, x + 22, y + 38, 22, c.ink, 700)}
  ${headers.map((head, i) => text(head, x + 22 + i * cw, y + 82, 13, c.slate, 800)).join("")}
  ${rows
    .map((row, r) =>
      row
        .map((cell, i) => {
          const yy = y + 120 + r * 48;
          const fill = i === row.length - 1 ? (String(cell).includes("Clear") || String(cell).includes("Confirm") ? c.green : String(cell).includes("Warn") || String(cell).includes("Pending") ? c.amber : c.slate) : c.ink;
          return `${r % 2 === 0 && i === 0 ? rect(x + 14, yy - 28, w - 28, 38, "#F8FAFC", "#F8FAFC", 8) : ""}${text(cell, x + 22 + i * cw, yy, 15, fill, i === 0 ? 700 : 600)}`;
        })
        .join("")
    )
    .join("")}`;
}

function diagramChain() {
  const items = ["Human", "Responsibility", "Task", "Agent", "Tool", "Data", "Approval", "Evidence"];
  const x0 = 118;
  const y = 398;
  const gap = 172;
  return `${base("Responsibility Layer for AI Agent Governance", "Pedigree maps the chain from human accountability to audit evidence.")}
  ${rect(96, 235, 1408, 430, c.white, c.line, 18, 'filter="url(#shadow)"')}
  ${pill("Responsibility Layer for AI Agent Governance", 132, 280, c.ink)}
  ${items
    .map((item, i) => {
      const x = x0 + i * gap;
      return `${i ? `<path d="M${x - 52} ${y} L${x - 8} ${y}" stroke="${c.steel}" stroke-width="4" stroke-linecap="round"/>` : ""}
      <circle cx="${x}" cy="${y}" r="54" fill="#E8F3F6" stroke="${c.steel}" stroke-width="2"/>
      ${text(item, x - item.length * 4.2, y + 7, 17, c.ink, 800)}`;
    })
    .join("")}
  ${text("Work belongs to responsibilities. Responsibilities belong to humans.", 396, 570, 28, c.ink, 700)}
  </svg>`;
}

function productSequenceSvg() {
  const cards = [
    ["Discover", "AI Responsibility Mapping Workshop", ["Transcript", "Org chart", "Responsibility graph"]],
    ["Govern", "Human, Responsibility, Agent, and Audit Manifests", ["Manifest cards", "Approvals", "Evidence"]],
    ["Enforce", "SDKs, gateways, policy checks, scoped credentials", ["Shield", "API", "Key"]]
  ];
  return `${base("Discover, Govern, Enforce", "A credible wedge, platform, and runtime roadmap.")}
  ${cards
    .map(([title, body, chips], i) => {
      const x = 100 + i * 500;
      return `${rect(x, 240, 410, 360, c.white, c.line, 16, 'filter="url(#shadow)"')}
      ${text(title, x + 32, 306, 38, i === 0 ? c.teal : i === 1 ? c.steel : c.green, 800)}
      ${text(body, x + 32, 356, 21, c.ink, 700)}
      ${chips.map((chip, j) => pill(chip, x + 32, 410 + j * 52, j === 1 ? c.steel : c.teal)).join("")}
      ${i < 2 ? `<path d="M${x + 430} 420 L${x + 478} 420" stroke="${c.steel}" stroke-width="4" stroke-linecap="round"/><path d="M${x + 478} 420 l-14 -12 m14 12 l-14 12" stroke="${c.steel}" stroke-width="4" fill="none" stroke-linecap="round"/>` : ""}`;
    })
    .join("")}</svg>`;
}

function dashboardSvg(cfg) {
  return `${dashboardBase(cfg.title, cfg.subtitle || "")}
  ${sidebar(cfg.nav || ["Dashboard", "Human Map", "Responsibilities", "Agents", "Outcomes", "Policies", "Audit"])}
  ${statCards(cfg.stats || [], 340, 154)}
  ${table(cfg.tableTitle || "Review Queue", 340, 400, 760, 360, cfg.headers || ["Item", "Owner", "Risk", "Status"], cfg.rows || [])}
  ${panel(cfg.panelTitle || "Details", 1130, 154, 390, 606, cfg.panel || [])}
  </svg>`;
}

const dashboards = [
  ["03-admin-console-overview.png", {
    title: "Pedigree Admin Console",
    subtitle: "AI Governance Overview",
    nav: ["Dashboard", "Human Map", "Responsibilities", "Agents", "Outcomes", "Policies & SOD", "Audit & Evidence", "Reports"],
    stats: [["Humans Mapped", "1,214"], ["Responsibilities", "327"], ["Agents Governed", "86"], ["Missing Owners", "6", "red"], ["SOD Warnings", "14", "amber"], ["Evidence Coverage", "88%", "green"]],
    tableTitle: "Top Risk Findings",
    headers: ["Finding", "Owner", "Risk", "Status"],
    rows: [["Agent missing owner", "Finance", "High", "Warn"], ["Tool scope drift", "RevOps", "Med", "Pending"], ["Evidence gap", "People", "Med", "Pending"], ["Policy blocked action", "Finance", "Low", "Clear"]],
    panelTitle: "Integration Health",
    panel: ["Workday connected", "Okta sync healthy", "ServiceNow pending", "GRC export ready", "SIEM feed active"]
  }],
  ["04-responsibility-discovery.png", {
    title: "Start Responsibility Discovery",
    subtitle: "Run guided sessions to identify who owns business outcomes and what can be delegated to AI.",
    nav: ["Discovery", "Sessions", "Transcripts", "Responsibilities", "Conflicts", "Roadmap"],
    stats: [["Readiness", "64%", "amber"], ["Sessions Scheduled", "4"], ["Transcripts Imported", "2"], ["Conflicts", "11", "amber"], ["Proposed Resp.", "73"], ["Ready Review", "28", "green"]],
    tableTitle: "Recommended Sessions",
    headers: ["Session", "Purpose", "Proposed", "Status"],
    rows: [["CEO + Executive", "Ownership map", "14", "Confirm"], ["CFO + Finance", "Controls", "22", "Pending"], ["CTO + Engineering", "Tool scope", "18", "Confirm"], ["CHRO + People", "Hiring risk", "19", "Pending"]],
    panelTitle: "Discovery Readiness",
    panel: ["Sponsor aligned", "Policies loaded", "Org chart imported", "Transcripts needed", "Conflict review queued"]
  }],
  ["05-review-queue.png", {
    title: "Responsibility Review Queue",
    subtitle: "AI-extracted responsibility candidates awaiting confirmation.",
    nav: ["Review Queue", "Evidence", "Conflicts", "Owners", "Manifests"],
    stats: [["Candidates", "73"], ["High Confidence", "51", "green"], ["Conflicts", "11", "amber"], ["Agent Ready", "29"], ["Escalations", "5", "red"], ["Reviewed", "34"]],
    tableTitle: "Extracted Responsibility Candidates",
    headers: ["Responsibility", "Owner", "Evidence", "Action"],
    rows: [["Invoice Exception Review", "Robert Kim", "8 refs", "Confirm"], ["Vendor Onboarding", "Dana Lee", "6 refs", "Edit"], ["Board Reporting", "Maya Patel", "12 refs", "Confirm"], ["Candidate Screening", "Anika Rao", "5 refs", "Warn"], ["Security Exception Review", "Owen Clark", "9 refs", "Confirm"]],
    panelTitle: "Selected Details",
    panel: ["Confidence 91%", "Ownership conflict found", "Delegatable tasks suggested", "Finance SOD applies", "Manager review required"]
  }],
  ["06-worker-workspace.png", {
    title: "Pedigree Worker Workspace",
    subtitle: "Robert Kim, Director of Finance",
    nav: ["Home", "My Profile", "My Responsibilities", "My Tasks", "My Agents", "Request Agent", "Approvals", "Outcomes"],
    stats: [["Responsibilities", "4"], ["Delegatable Tasks", "9"], ["Active Agents", "2"], ["Pending Requests", "1", "amber"], ["Outcome Impact", "+28 hrs", "green"], ["Evidence Due", "3"]],
    tableTitle: "My Responsibilities",
    headers: ["Responsibility", "Agents", "KPI", "Status"],
    rows: [["Invoice Exception Review", "2", "+31%", "Clear"], ["Vendor Onboarding", "0", "Ready", "Pending"], ["Monthly Close Evidence", "1", "+18%", "Clear"], ["Budget Variance Reporting", "0", "Ready", "Confirm"]],
    panelTitle: "Ask Pedigree Copilot",
    panel: ["Request an agent", "Draft an evidence packet", "Review delegatable tasks", "Open my manifests"]
  }],
  ["07-agent-request-copilot.png", {
    title: "Request an Agent",
    subtitle: "Scope a natural-language request under a confirmed responsibility.",
    nav: ["My Responsibilities", "Request Agent", "Copilot", "Approvals", "Evidence"],
    stats: [["Owner", "Robert Kim"], ["Responsibility", "Invoice"], ["Delegation", "Allowed", "green"], ["SOD", "Clear", "green"], ["Approval", "Manager", "amber"], ["Tools", "3"]],
    tableTitle: "Copilot Conversation",
    headers: ["Speaker", "Message", "Scope", "Status"],
    rows: [["Robert", "Summarize invoice exceptions", "Finance", "Pending"], ["Copilot", "Draft agent under Invoice Exception Review", "Allowed", "Clear"], ["Copilot", "Block payment release and bank edits", "SOD", "Clear"]],
    panelTitle: "Live Scope Check",
    panel: ["Human Owner Robert Kim", "Delegation allowed", "Required approval Finance Manager", "Tools NetSuite, ServiceNow, Slack", "Generate manifest draft"]
  }],
  ["08-agent-request-review.png", {
    title: "Agent Request Review",
    subtitle: "Invoice Exception Summary Agent",
    nav: ["Approvals", "Requests", "Policies", "Tools", "Evidence"],
    stats: [["Risk Tier", "Medium", "amber"], ["SOD", "Clear", "green"], ["Tools", "4"], ["Approvals", "2", "amber"], ["Evidence Rules", "7"], ["Blocked Actions", "3", "red"]],
    tableTitle: "Requested Scope",
    headers: ["Area", "Requested", "Control", "Status"],
    rows: [["Delegated tasks", "Draft summaries", "Responsibility", "Clear"], ["Allowed tools", "NetSuite read", "Tool policy", "Clear"], ["Forbidden", "Release payment", "SOD policy", "Clear"], ["Approval chain", "Manager", "Workflow", "Pending"]],
    panelTitle: "Approval Chain",
    panel: ["Manager approval pending", "Finance control owner required", "CISO not required", "Approve, change, or reject"]
  }],
  ["09-manifest-studio.png", {
    title: "Agent Manifest Studio",
    subtitle: "Invoice Exception Summary Agent | Ready to Export",
    nav: ["Manifest Studio", "Components", "System Prompt", "Skills", "MCP Tools", "Evidence", "Runtime"],
    stats: [["Readiness", "92%", "green"], ["SOD", "Clear", "green"], ["Tools", "4/4"], ["Evidence", "7"], ["Approvals", "3"], ["Risk Tier", "Medium", "amber"]],
    tableTitle: "Manifest Components",
    headers: ["Component", "Source", "Locked", "Status"],
    rows: [["Agent Identity", "Request", "No", "Clear"], ["Human Owner", "Human Manifest", "Yes", "Clear"], ["Responsibility Scope", "Resp Manifest", "Yes", "Clear"], ["Tools & MCP", "Registry", "Yes", "Clear"], ["Validation Tests", "Policy", "No", "Pending"]],
    panelTitle: "Runtime & Export",
    panel: ["Target runtime Claude", "Recommended Sonnet", "Manual copy/paste", "Copy instructions", "Download bundle"]
  }],
  ["10-system-prompt-editor.png", {
    title: "System Prompt Editor",
    subtitle: "Locked governance sections with source attribution.",
    nav: ["Prompt Sections", "Forbidden Actions", "Tool Rules", "Evidence", "Diff"],
    stats: [["Sections", "17"], ["Locked", "8"], ["Policy Sources", "3"], ["Violations", "0", "green"], ["Risk", "Medium", "amber"], ["Ready", "Yes", "green"]],
    tableTitle: "Section 7: Forbidden Actions",
    headers: ["Rule", "Source", "Severity", "Status"],
    rows: [["Approve invoice", "Finance SOD", "Critical", "Clear"], ["Release payment", "Governance", "Critical", "Clear"], ["Modify vendor bank details", "Responsibility", "Critical", "Clear"], ["Delete finance records", "Policy", "Critical", "Clear"]],
    panelTitle: "Section Information",
    panel: ["Source type SOD Policy", "Status locked by policy", "Finance SOD Policy", "Responsibility Manifest", "Corporate Governance Policy"]
  }],
  ["11-skills-library.png", {
    title: "Skills Library",
    subtitle: "Reusable governed skills for approved agents.",
    nav: ["Skills", "Examples", "Version History", "Dependencies", "Policies"],
    stats: [["Active Skills", "42"], ["Used by Agents", "86"], ["Policy Linked", "39"], ["Owner", "Sarah"], ["Version", "1.2"], ["Status", "Active", "green"]],
    tableTitle: "Invoice Exception Summary",
    headers: ["Step", "Input", "Output", "Status"],
    rows: [["Classify exception", "Invoice", "Category", "Clear"], ["Gather evidence", "PO", "Packet", "Clear"], ["Route approval", "Manager", "Draft", "Pending"], ["Capture evidence", "Hashes", "Audit event", "Clear"]],
    panelTitle: "Skill Details",
    panel: ["Owner Sarah Chen", "Dependencies SOD Self-Check", "Policy Check required", "Used by 12 agents", "Version history clean"]
  }],
  ["12-tools-mcp.png", {
    title: "Tools & MCP Connections",
    subtitle: "Scoped tool access tied to responsibility and task boundaries.",
    nav: ["Tools", "MCP Registry", "Scopes", "Credentials", "Evidence"],
    stats: [["Approved Tools", "4"], ["Blocked Scopes", "7", "red"], ["Credential", "Scoped", "green"], ["Expiry", "90d"], ["Revocation", "Yes", "green"], ["Logging", "On", "green"]],
    tableTitle: "Approved Connections",
    headers: ["Tool", "Allowed", "Blocked", "Credential"],
    rows: [["NetSuite MCP", "invoices.read", "payments.release", "Scoped"], ["ServiceNow", "workflow.route", "approval.final", "Scoped"], ["Slack", "finance.channel", "external.send", "Scoped"], ["Email Draft", "draft.only", "send", "Scoped"]],
    panelTitle: "Credential Model",
    panel: ["Customer IdP scoped token", "Policy metadata returned", "Tool validates credential", "Pedigree records evidence", "Revocation supported"]
  }],
  ["13-outcomes-dashboard.png", {
    title: "Outcomes Dashboard",
    subtitle: "KPI tracking at the responsibility level.",
    nav: ["Outcomes", "KPI Setup", "Responsibilities", "Agents", "Evidence", "Reports"],
    stats: [["Outcomes Tracked", "327"], ["Agent Influenced", "196"], ["Hours Saved", "842/mo", "green"], ["Cycle Time", "-31%", "green"], ["Exceptions", "14", "amber"], ["Evidence", "88%", "green"]],
    tableTitle: "KPI Movement by Responsibility",
    headers: ["Responsibility", "Impact", "Evidence", "Risk"],
    rows: [["Invoice Exception Review", "-50% cycle", "96%", "Clear"], ["Board Reporting", "+18 hrs", "91%", "Clear"], ["Renewal Risk", "+9%", "84%", "Pending"], ["Candidate Screening", "+22%", "61%", "Warn"]],
    panelTitle: "Top Improving",
    panel: ["Invoice exception review", "Monthly close evidence", "Customer renewal risk", "Implementation delay triage"]
  }],
  ["14-outcome-detail.png", {
    title: "Invoice Exception Review Outcome",
    subtitle: "Owner Robert Kim | Finance | 2 supporting agents",
    nav: ["Overview", "KPIs", "Agent Contribution", "Evidence", "History"],
    stats: [["Cycle Time", "1.9d", "green"], ["Manual Hours", "5", "green"], ["Completeness", "96%", "green"], ["SOD Exceptions", "0", "green"], ["Target", "1.5d"], ["Confidence", "High", "green"]],
    tableTitle: "Agent Contribution",
    headers: ["Agent", "Volume", "KPI", "Risk"],
    rows: [["Invoice Summary Agent", "412", "Cycle time", "Clear"], ["Evidence Capture Agent", "389", "Completeness", "Clear"], ["Approval Routing Agent", "204", "Manual hours", "Pending"]],
    panelTitle: "Before and After",
    panel: ["Baseline 3.8 days", "Current 1.9 days", "Target 1.5 days", "Evidence confidence high", "Risk status clear"]
  }],
  ["15-audit-packet.png", {
    title: "Audit Packet Explorer",
    subtitle: "Invoice Exception Summary Agent | May 2026",
    nav: ["Packets", "Manifests", "Approvals", "Policy", "Hashes", "Exports"],
    stats: [["Manifest Hashes", "4"], ["Approvals", "3"], ["Tool Calls", "219"], ["Blocked", "2", "amber"], ["Integrity", "Verified", "green"], ["Export", "Ready", "green"]],
    tableTitle: "Audit Event Timeline",
    headers: ["Time", "Event", "Decision", "Hash"],
    rows: [["09:14", "Agent approved", "Clear", "sha256"], ["10:02", "Policy evaluated", "Clear", "sha256"], ["10:03", "Tool call requested", "Clear", "sha256"], ["10:05", "Action blocked", "Warn", "sha256"], ["10:08", "Evidence exported", "Clear", "sha256"]],
    panelTitle: "Integrity Summary",
    panel: ["manifest_hash", "prompt_context_hash", "tool_request_hash", "output_hash", "audit_event_hash"]
  }]
];

function opportunityMap() {
  const labels = [
    ["AI Governance", 540, 275],
    ["NHI / Agent Identity", 865, 275],
    ["IAM / IGA", 470, 545],
    ["GRC & Audit Evidence", 905, 545],
    ["Agentic AI Operations", 680, 675]
  ];
  return `${base("Pedigree sits at the convergence", "AI Governance, NHI, GRC, IAM, and Agentic AI Operations.")}
  ${labels.map(([label, x, y], i) => `<circle cx="${x}" cy="${y}" r="170" fill="${i % 2 ? "#DCEEEF" : "#E8F3F6"}" stroke="${c.steel}" stroke-width="2" opacity="0.84"/>${text(label, x - String(label).length * 5, y + 7, 22, c.ink, 800)}`).join("")}
  <circle cx="760" cy="470" r="145" fill="${c.ink}" opacity="0.96"/>
  ${text("Responsibility", 662, 456, 28, c.white, 800)}
  ${text("Layer", 720, 494, 28, c.white, 800)}
  </svg>`;
}

async function save(name, svg) {
  await sharp(Buffer.from(svg)).png().toFile(path.join(outDir, name));
}

await save("01-homepage-hero-diagram.png", diagramChain());
await save("02-product-sequence.png", productSequenceSvg());
for (const [name, cfg] of dashboards) {
  await save(name, dashboardSvg(cfg));
}
await save("16-opportunity-map.png", opportunityMap());

console.log("Generated 16 Pedigree visual assets.");
