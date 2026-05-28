export const navItems = [
  { href: "/", label: "Start Here" },
  { href: "/investor", label: "Investor" },
  { href: "/product", label: "Product" },
  { href: "/technical", label: "Technical" },
  { href: "/gtm", label: "GTM" },
  { href: "/screens", label: "Screens" },
  { href: "/downloads", label: "Downloads" },
  { href: "/faq", label: "FAQ" }
];

export const chain = ["Human", "Responsibility", "Task", "Agent", "Tool", "Data", "Approval", "Evidence"];

export const productSequence = [
  {
    title: "Discover",
    label: "Immediate wedge",
    body: "AI Responsibility Mapping Workshops produce the first responsibility graph, agent opportunity map, SOD risk report, and governance roadmap.",
    proof: ["Responsibility graph", "Agent opportunity map", "Evidence gap report"]
  },
  {
    title: "Govern",
    label: "SaaS platform",
    body: "Human, Responsibility, Agent, and Audit Manifests maintain ownership, approvals, evidence, context packs, lifecycle state, and control mappings.",
    proof: ["Manifest workflows", "Approval routing", "Audit packets"]
  },
  {
    title: "Enforce",
    label: "Expansion path",
    body: "Runtime policy checks, gateways, SDKs, and scoped credential brokerage mature the platform from governance record to authority decision layer.",
    proof: ["Policy checks", "Gateway patterns", "Scoped credentials"]
  }
];

export const problemCards = [
  ["Ownership is unclear", "Agents can perform tasks, but companies often cannot say who owns the underlying business outcome."],
  ["Context access is messy", "Agents need context to work, but not all context should be available for every responsibility."],
  ["Evidence is scattered", "Approvals, prompts, tool calls, and outputs live across disconnected platforms."],
  ["Controls are siloed", "Each AI platform sees its own activity, while the enterprise needs cross-platform accountability."],
  ["Agents are multiplying", "Copilots, custom GPTs, coding agents, workflow automations, and AI SaaS modules are spreading at once."]
];

export const workshopWeeks = [
  ["Week 1", "Scope and source collection", "Org scope, stakeholder map, source intake plan"],
  ["Week 2", "Executive and department sessions", "Responsibility candidates, ownership conflicts, delegation candidates"],
  ["Week 3", "AI-assisted extraction and review", "Confirmed responsibilities, task boundaries, SOD warnings"],
  ["Week 4", "Governance roadmap and readout", "Responsibility graph, agent opportunity map, audit-readiness gap report"]
];

export const screenAssets = [
  ["01-homepage-hero-diagram.png", "Homepage Hero Diagram", "A conceptual map of the responsibility chain.", "Investors", "The category can be explained in one view.", "Concept"],
  ["02-product-sequence.png", "Discover, Govern, Enforce", "The product sequence from workshop wedge to runtime roadmap.", "Investors", "Pedigree has a practical wedge and expansion path.", "Concept"],
  ["03-admin-console-overview.png", "Admin Console Overview", "A company-wide AI governance command surface.", "CISO", "Executives can see owners, risks, approvals, and evidence.", "Admin Console"],
  ["04-responsibility-discovery.png", "Responsibility Discovery", "Guided sessions for mapping responsibilities.", "CISO and department leaders", "The workshop can become productized software.", "Responsibility Discovery"],
  ["05-review-queue.png", "Responsibility Review Queue", "AI-extracted responsibilities awaiting human confirmation.", "Managers", "AI proposes, but humans confirm ownership and scope.", "Responsibility Discovery"],
  ["06-worker-workspace.png", "Worker AI Workspace", "The employee front door for responsibilities and agents.", "Employees", "Pedigree is usable beyond admin teams.", "Worker Workspace"],
  ["07-agent-request-copilot.png", "Agent Request Copilot", "Natural language request converted into scoped agent intent.", "Workers", "Responsibility boundaries guide agent creation.", "Worker Workspace"],
  ["08-agent-request-review.png", "Agent Request Review", "Manager and control-owner approval workflow.", "Managers and admins", "Approvals are tied to responsibility, tools, and SOD.", "Audit and Evidence"],
  ["09-manifest-studio.png", "Agent Manifest Studio", "The governed prompt and runtime bundle assembly surface.", "Prompt engineers", "Pedigree compiles governance into deployable agent instructions.", "Agent Manifest Studio"],
  ["10-system-prompt-editor.png", "System Prompt Editor", "Locked prompt sections with policy source attribution.", "Technical reviewers", "Governance constraints travel into the system prompt.", "Agent Manifest Studio"],
  ["11-skills-library.png", "Skills Library", "Reusable governed skills for approved agents.", "Builders", "Common skills can be versioned and governed.", "Agent Manifest Studio"],
  ["12-tools-mcp.png", "Tools and MCP Connections", "Scoped tool access and blocked actions.", "IAM and security", "Pedigree adds responsibility context above credentials.", "Agent Manifest Studio"],
  ["13-outcomes-dashboard.png", "Outcomes Dashboard", "Responsibility-level KPI and governance tracking.", "Executives", "Pedigree shows governed productivity, not just usage.", "Outcomes"],
  ["14-outcome-detail.png", "Responsibility Outcome Detail", "One responsibility with KPI, agent, and evidence detail.", "Finance leaders", "Agent impact can be tied to evidence confidence.", "Outcomes"],
  ["15-audit-packet.png", "Audit Packet Explorer", "Manifest, approval, policy, and hash-chain evidence.", "Audit and compliance", "Pedigree can produce diligence-grade evidence.", "Audit and Evidence"],
  ["16-opportunity-map.png", "Investor Opportunity Map", "Market convergence around the Responsibility Layer.", "Investors", "The market wedge sits between existing categories.", "Concept"]
];

export const docs = [
  ["00_start_here_investor_overview", "Start Here Investor Overview", "Start Here", "Investor", "The fast orientation document for the full Pedigree story."],
  ["01_one_page_teaser", "One Page Teaser", "Investor", "Investor", "A concise one-page investor summary."],
  ["02_investor_memo", "Investor Memo", "Investor", "Investor", "Readable investor narrative for the thesis, wedge, product, and market."],
  ["03_pitch_deck_outline", "Pitch Deck Outline", "Investor", "Investor", "Slide-by-slide structure for the fundraising story."],
  ["04_market_opportunity", "Market Opportunity", "Investor", "Investor", "Market convergence and bottom-up framing."],
  ["05_competitive_matrix", "Competitive Matrix", "Investor", "Investor", "Pedigree's position versus HRIS, IAM, NHI, GRC, AI platforms, and AI security."],
  ["06_product_vision", "Product Vision", "Product", "Product and design", "Core product surfaces and governance objects."],
  ["07_product_screens_guide", "Product Screens Guide", "Product", "Product and design", "Screen inventory and use in the microsite."],
  ["08_product_roadmap", "Product Roadmap", "Product", "Product and design", "Phased roadmap from Discover to Enforce."],
  ["09_worker_workspace_brief", "Worker Workspace Brief", "Product", "Product and design", "Employee-facing product surface and workflows."],
  ["10_agent_manifest_studio_brief", "Agent Manifest Studio Brief", "Product", "Product and technical", "Governed prompt compiler and runtime bundle concept."],
  ["11_outcomes_dashboard_brief", "Outcomes Dashboard Brief", "Product", "Executives", "Responsibility-level KPI tracking with governance overlay."],
  ["12_responsibility_layer_whitepaper_v2_1", "Responsibility Layer Whitepaper", "Technical", "Technical diligence", "The source-of-truth architecture and category document."],
  ["13_technical_architecture_appendix", "Technical Architecture Appendix", "Technical", "Technical diligence", "Services, event model, policy engine, and runtime maturity."],
  ["14_manifest_schema_appendix", "Manifest Schema Appendix", "Technical", "Technical diligence", "Practical schemas for Human, Responsibility, Agent, and Audit Manifests."],
  ["15_runtime_enforcement_roadmap", "Runtime Enforcement Roadmap", "Technical", "Technical diligence", "Honest enforcement maturity model."],
  ["16_ai_responsibility_mapping_workshop", "AI Responsibility Mapping Workshop", "GTM", "CISO and GTM", "The commercial wedge, structure, and deliverables."],
  ["17_ciso_sales_narrative", "CISO Sales Narrative", "GTM", "CISO", "Buyer narrative for security, IAM, and audit stakeholders."],
  ["18_design_partner_plan", "Design Partner Plan", "GTM", "GTM", "Design partner profile, outreach, pricing hypothesis, and conversion path."],
  ["19_fireflies_validation_quotes", "Validation Quotes", "GTM", "Investor", "Anonymized discovery quotes and interpretation."],
  ["20_investor_microsite_content", "Investor Microsite Content", "Visuals", "Builder", "Page-by-page copy for this microsite."],
  ["21_microsite_build_spec", "Microsite Build Spec", "Visuals", "Builder", "Route, design, access, and download requirements."],
  ["22_microsite_build_prompt", "Microsite Build Prompt", "Visuals", "Builder", "Implementation checklist for the microsite."],
  ["23_visual_asset_generation_plan", "Visual Asset Generation Plan", "Visuals", "Design", "Prompt plan used for the product visuals."],
  ["CODEX_MASTER_PROMPT", "Codex Master Prompt", "Root", "Builder", "Top-level build instructions and constraints."],
  ["README", "README", "Root", "All readers", "Package overview and recommended usage."]
].map(([id, title, category, audience, summary]) => ({
  id,
  title,
  category,
  audience,
  summary,
  markdownPath: `/downloads/md/${id}.md`,
  pdfPath: `/downloads/pdf/${id}.pdf`
}));

export const faqs = [
  ["Is Pedigree an AI governance tool?", "Pedigree is responsibility-anchored AI agent governance. It complements AI governance by focusing on the operational chain from human responsibility to agent action."],
  ["Is Pedigree an IAM or NHI product?", "No. IAM and NHI tools govern identities and credentials. Pedigree maps the human-owned responsibility that justifies an agent's authority."],
  ["Is Pedigree a GRC tool?", "No. GRC systems manage controls and evidence workflows. Pedigree generates responsibility-linked evidence for agentic work and can feed GRC systems."],
  ["Can Pedigree enforce runtime actions today?", "The product is sequenced. Discover and Govern create value first. Enforce matures through SDKs, gateways, policy checks, and scoped credential brokerage."],
  ["Why services first?", "Most enterprises do not yet have a clean responsibility graph. The workshop creates immediate value and produces the structured data needed for the SaaS platform."]
];
