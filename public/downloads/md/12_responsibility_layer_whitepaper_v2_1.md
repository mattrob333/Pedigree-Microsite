# The Responsibility Layer

## AI Agent Governance for the Agentic Enterprise

**Document:** Pedigree Responsibility Layer Whitepaper  
**Version:** 2.1 Revised Draft  
**Prepared for:** Pedigree / Tier 4 Intelligence  
**Primary audience:** CISO, with CIO, IAM, Compliance, Internal Audit, and department executives as stakeholders  
**Status:** v2.1 revision based on Round 2 critique and source check  
**Date:** May 27, 2026

### Source note

This v2.1 rewrite builds on the v2.0 revised draft. Round 1 fixed the structural gaps: CISO buyer focus, explicit non-human identity framing, product sequencing, event-sourced manifests, audit-grade evidence, and runtime enforcement maturity. Round 2 identified a smaller patch list: expand the competitive answers that matter most, add HIPAA, GLBA, and PCI-DSS control mappings, rewrite the buyer pitches, show hash fields in the schemas, clarify credential brokerage, promote Responsibility Context Packs, add design partner recruitment, and strengthen the investor case.

---

## Executive Summary

Enterprise AI is moving from chat interfaces into agentic systems that can perform work. These agents can draft communications, retrieve internal context, call APIs, update records, route approvals, prepare evidence, and coordinate multi-step workflows.

That shift creates a governance problem that existing enterprise systems do not fully solve.

HRIS systems know who works at the company. IAM and IGA systems know which accounts and entitlements exist. GRC systems manage controls and evidence. Data security tools understand sensitive data exposure. AI platforms see activity inside their own environments. None of those systems fully answer the new enterprise question created by AI agents:

> Which human-owned business responsibility is this AI agent performing, and is it allowed to perform it?

That is the missing layer.

Pedigree is designed around one core belief:

> AI does not replace jobs first. It absorbs responsibilities.

A job is broad. A task is narrow. A responsibility is the durable business outcome that remains accountable to a human and the enterprise.

Pedigree makes responsibility a first-class governance object. It maps:

```text
Human -> Responsibility -> Task -> Agent -> Tool -> Data -> Approval -> Evidence
```

The result is a responsibility graph: a governed map of which humans own which outcomes, which tasks can be delegated to agents, what authority those agents inherit, what authority they do not inherit, what evidence is generated, and what happens when people, policies, tools, or risks change.

For the CISO, the problem is urgent because AI risk is no longer only a model-risk question. It is now an operating-control question:

1. Which AI agents exist across the company?
2. Who, by name, owns the business responsibility each agent supports?
3. Could the company produce audit-grade evidence that the agent acted inside approved scope?

Pedigree answers those questions by combining three product motions:

| Layer | What it does | Maturity |
|---|---|---|
| **Pedigree Discover** | Runs AI Responsibility Mapping Workshops and produces the initial responsibility graph, agent opportunity map, SOD risk report, and governance roadmap. | Immediate wedge |
| **Pedigree Govern** | Maintains Human, Responsibility, Agent, and Audit Manifests with approvals, lifecycle states, evidence exports, and control mappings. | SaaS platform |
| **Pedigree Enforce** | Enforces runtime scope through SDKs, policy checks, gateway patterns, and ultimately scoped credential brokerage for agent identities. | Roadmap |

One of Pedigree's strongest differentiators is the **Responsibility Context Pack**. Traditional governance asks what an agent can access or execute. Pedigree also asks what the agent is allowed to know for a specific responsibility. That context boundary becomes a control surface for retrieval, summarization, evidence, and prompt-injection resistance.

The key strategic point is this: Pedigree should not initially overclaim that it can discover and control every agent in every tool on day one. The first credible wedge is an **AI Responsibility Mapping Workshop** that helps the enterprise understand the responsibilities being delegated before it scales agent deployment.

This whitepaper defines the Responsibility Layer, explains why it matters, shows how Pedigree's architecture works, addresses non-human identity governance directly, maps the product to audit and regulatory needs, and clarifies how Pedigree can compete against AI security, GRC, IGA, data security, and agent platform vendors without becoming another generic dashboard.

---

## 1. The Enterprise AI Governance Gap

### 1.1 The old stack was built for humans, applications, and accounts

Most enterprise governance systems were designed around stable assumptions:

- Employees have roles.
- Employees receive access.
- Applications perform known functions.
- Identity systems grant permissions.
- Managers approve access.
- GRC teams collect evidence.
- Auditors review controls.
- Workflows are owned by departments.

This model worked reasonably well when software was mostly passive. Applications stored data, enforced workflows, and waited for humans to act.

AI agents change that.

Agents can interpret instructions, retrieve context, use tools, call APIs, draft content, recommend decisions, and execute multi-step workflows. They may act under a human's direction, but they can still create operational, financial, legal, compliance, security, and reputational risk.

The governance challenge is not merely that agents exist. The challenge is that agents carry pieces of human work into software, often faster than the enterprise can map accountability.

### 1.2 The new problem is not just model risk

Many AI governance programs focus on model-level questions:

- Is the model evaluated?
- Is the model biased?
- Is the model explainable?
- Is the model secure?
- Is the model compliant with policy?

Those questions matter, but agentic AI creates operational questions that are closer to control design, identity governance, and audit readiness:

- What is this agent allowed to do?
- Which tools can it call?
- What data can it access?
- Which human owns the outcome?
- Which business responsibility justifies the agent?
- Who approved the agent?
- What evidence does it generate?
- What happens if the human owner changes roles or leaves?
- Does the agent combine duties that should be separated?
- Is it acting inside the responsibility the human actually owns?

That is not only model governance. It is responsibility governance.

### 1.3 Existing systems each see part of the picture

| System type | What it knows | What it usually misses |
|---|---|---|
| HRIS | Employees, titles, departments, reporting lines | Delegatable responsibilities, agent task boundaries, runtime evidence |
| IAM / IGA | Accounts, groups, permissions, entitlements | Business outcome, human responsibility, agent purpose, delegation reason |
| NHI security | Service accounts, API keys, secrets, machine identities, agent identities | The human-owned responsibility that justifies delegated authority |
| AI platforms | Activity inside one AI environment | Cross-platform accountability, enterprise responsibility map, SOD across agents |
| GRC | Controls, risks, policies, evidence workflows | Agent-specific lineage from human owner to runtime action |
| Data security | Sensitive data discovery, classification, exposure, policy | Responsibility-specific context boundaries and allowed retrieval |
| Workflow tools | Tasks, tickets, automations | Human accountability, approval boundaries, and responsibility ownership |

Pedigree connects these fragments around the missing object: the human-owned responsibility being delegated to an AI agent.

---

## 2. Jobs, Responsibilities, Tasks, and Agents

Pedigree depends on a clear distinction:

```text
Job != Responsibility != Task != Agent
```

### 2.1 Job

A job is the broad role a human occupies inside an organization.

A job includes expectations, relationships, judgment, communications, budget context, authority, responsibilities, tasks, and culture. For example, a Director of Finance may own vendor onboarding, invoice review, monthly close, budget reporting, policy compliance, and team leadership.

A job is too broad to safely scope an AI agent.

### 2.2 Responsibility

A responsibility is a human-owned business outcome inside a job.

Examples:

- Vendor onboarding
- Invoice exception review
- Monthly close evidence
- Board and investor reporting
- Candidate screening
- Security exception review
- Customer renewal risk management
- Pipeline data accuracy

A responsibility is more precise than a job and more meaningful than a task. It has an outcome, owner, stakeholders, KPIs, risk profile, approval requirements, evidence requirements, and policy constraints.

Responsibilities are the right governance unit for AI delegation.

### 2.3 Task

A task is a discrete piece of work that contributes to a responsibility.

Examples:

- Draft an email.
- Summarize a customer account.
- Pull invoice data.
- Compare a purchase order to an invoice.
- Generate a board update draft.
- Flag a policy exception.
- Route an approval packet.

Tasks can often be delegated to AI agents. But tasks do not carry full accountability. The responsibility does.

### 2.4 Agent

An agent is an AI-powered execution system that performs delegated tasks under a responsibility.

An agent may use tools, access data, retrieve context, draft content, recommend decisions, prepare evidence, route approvals, monitor changes, or trigger workflows.

In Pedigree, an agent should not exist as a free-floating actor. Every governed agent is anchored to:

```text
Human owner + confirmed responsibility + delegated task scope
```

That anchor is the core of the Responsibility Layer.

---

## 3. Why Responsibility Is the Atomic Unit of AI Governance

### 3.1 Jobs are too broad

A human's job may cover dozens of responsibilities. Granting agent authority based only on a job title is dangerous.

Example:

```text
Title: VP of People
```

That title may include hiring strategy, candidate screening, compensation review, employee relations, performance management, termination workflows, and policy compliance.

An agent helping with candidate screening should not automatically inherit authority related to compensation decisions, employee discipline, or termination.

### 3.2 Tasks are too narrow

A task does not explain the business outcome.

Example:

```text
Task: Draft candidate summary
```

That task alone does not tell the enterprise whether the work is part of candidate screening, who owns the hiring responsibility, which jurisdiction applies, whether AI can be used, what evidence must be preserved, what human review is required, or which data is prohibited.

The responsibility provides the context.

### 3.3 Responsibilities map to risk and ROI

Enterprises fund and manage outcomes, not only tasks.

Examples:

- Reduce invoice cycle time.
- Improve customer retention.
- Shorten implementation delays.
- Reduce support backlog.
- Improve sales pipeline quality.
- Lower audit evidence burden.
- Improve engineering throughput.

If AI helps carry a responsibility differently, the business case can be tied to cycle time, headcount leverage, audit effort, risk reduction, support volume, contractor spend, or revenue retention.

### 3.4 Responsibilities preserve accountability

When AI performs work, the company still needs a human who stands behind the result.

The model provider is unlikely to accept accountability for a customer promise, hiring decision, payment approval, legal interpretation, security exception, production change, board report, or financial statement support package.

Responsibility remains inside the enterprise.

Pedigree makes that accountability visible, computable, reviewable, and auditable.

---

## 4. Pedigree's Responsibility Layer

### 4.1 The core object: Responsibility Manifest

A Responsibility Manifest is a structured governance record defining a human-owned outcome and the boundaries around delegating parts of that outcome to AI agents.

A Responsibility Manifest answers:

- What outcome is owned?
- Who owns it?
- Who approves it?
- Which tasks support it?
- Which tasks are delegatable?
- Which tasks are non-delegatable?
- Which tools and data are involved?
- Which policies apply?
- Which SOD conflicts exist?
- What evidence is required?
- What review cadence applies?
- Which agents are attached?
- Which versions were active at a given point in time?

### 4.2 Manifest hierarchy

Pedigree organizes governance objects as a hierarchy and graph:

```text
Organization Manifest
  -> Human Manifest
    -> Responsibility Manifest
      -> Agent Manifest
        -> Audit Events
```

The Human Manifest defines the person and their authority ceiling.

The Responsibility Manifest defines the owned outcome and delegation boundary.

The Agent Manifest defines the specific AI worker operating under that boundary.

Audit Events preserve the evidence trail of approvals, policy decisions, runtime actions, exceptions, and reviews.

### 4.3 System of intelligence first, system of record later

Pedigree should be precise about the phrase "system of record."

In early deployments, Pedigree is best described as:

```text
The responsibility graph and governance control plane for human-to-agent delegation.
```

It becomes a system of record only when the customer makes Pedigree the authoritative workflow for responsibility approval, agent approval, manifest versioning, and evidence export.

That distinction matters. Investors, CISOs, auditors, and platform architects know that a system of record must define who writes to it, who reads from it, what downstream systems depend on it, and what happens when it is wrong.

Pedigree's credible path is:

1. System of intelligence: discover and map responsibility delegation.
2. Governance control plane: maintain manifests, approvals, evidence, and review workflows.
3. System of record: become the authoritative record for delegated AI responsibilities and agent approvals.

---

## 5. The Discovery Wedge: AI Responsibility Mapping Workshop

### 5.1 Why the workshop should lead

Most companies cannot govern AI delegation because they have not mapped responsibility ownership in enough detail.

Org charts show reporting lines. Job descriptions are often stale. SOPs describe process. IAM shows access. None of these reliably show which human owns which business outcome, what can be delegated, and where accountability or SOD gaps exist.

That makes the first commercial wedge a discovery motion, not a runtime enforcement promise.

Pedigree should lead with:

> Before you govern AI agents, you need to know which human-owned responsibilities your company is actually delegating to them.

### 5.2 Offer name

```text
AI Responsibility Mapping Workshop
```

This name is simpler than "AI Agent Org Mapping + Permission Blueprinting" and easier for CISOs, CIOs, and compliance teams to remember.

### 5.3 Four-week workshop structure

| Week | Focus | Output |
|---|---|---|
| 1 | Scope, sponsor alignment, source collection | Org scope, stakeholder map, data intake plan |
| 2 | Executive and department responsibility sessions | Responsibility candidates, ownership conflicts, delegation candidates |
| 3 | AI-assisted extraction and human review | Confirmed responsibilities, delegatable tasks, non-delegatable tasks, SOD warnings |
| 4 | Governance roadmap and executive readout | Responsibility graph, agent opportunity map, SOD risk report, audit readiness gap report |

### 5.4 Workshop deliverables

The workshop produces value even before full platform deployment:

- Org responsibility map
- Responsibility Manifests
- Agent opportunity map
- Delegation risk report
- SOD conflict report
- Evidence readiness report
- AI governance roadmap
- Pilot backlog for Pedigree Govern or customer-owned implementation

### 5.5 First-call discovery framework

The first sales call should not start with a demo. It should test whether the buyer has the problem.

Ask three diagnostic questions:

1. How many AI agents, AI workflows, copilots, custom GPTs, coding agents, automations, or AI-enabled SaaS workflows do you estimate are operating across the company today, and who owns the inventory?
2. When an AI system takes an action that affects a customer, payment, employee record, production system, or regulated workflow, who, by name, is accountable on your org chart?
3. If your auditor, board, or regulator asked tomorrow for evidence that an AI agent acted inside approved scope, could you produce it within 48 hours?

If the buyer cannot answer those questions, Pedigree has a wedge.

### 5.6 Why services-led does not weaken the product thesis

A services-led first motion can be an advantage.

The workshop gives the customer tangible value quickly. It also gives Pedigree the most valuable proprietary input: the actual responsibility graph of the company. That graph is richer than an agent inventory, stronger than a static org chart, and harder for competitors to recreate from logs alone.

---

## 6. Manifest Architecture

### 6.1 Human Manifest

The Human Manifest answers:

> Who is this person, what authority do they hold, and what authority can they delegate?

It should include:

- Opaque human ID
- Display name and role
- Department
- Manager and reporting lineage
- Employment status
- Authority ceiling
- Tool identities
- Data domains
- Responsibility references
- Agent ownership references
- Review status
- Version history
- Audit trail

Important design rule:

```text
Use opaque IDs as primary keys. Use slugs and names only as mutable display fields.
```

Semantic IDs like `human_robert_kim` or `resp_invoice_exception_review` are readable, but fragile. People change names. Responsibilities get renamed. Departments reorganize. Audit trails must not break when display labels change.

### 6.2 Responsibility Manifest

A Responsibility Manifest should be versioned, reviewable, and event-sourced.

Example structure:

```yaml
responsibility_manifest:
  responsibility_id: "uuid-resp-7f3a..."
  display_slug: "finance.invoice_exception_review"
  display_name: "Invoice Exception Review"
  owner_human_id: "uuid-human-91b2..."
  department_id: "uuid-dept-finance"
  business_outcome: "Resolve invoice exceptions before payment release."
  risk_tier: "high"
  lifecycle_state: "active_responsibility_manifest"
  version: 4
  valid_from: "2026-05-27T00:00:00Z"
  valid_to: null

  integrity:
    manifest_hash: "sha256:7ad4..."
    previous_manifest_hash: "sha256:2bb9..."
    hash_algorithm: "sha256"
    source_event_ids:
      - "event-responsibility-manager-approved-..."
      - "event-responsibility-security-reviewed-..."

  delegatable_tasks:
    - task_id: "uuid-task-collect-context"
      display_name: "Collect invoice and purchase order context"
      max_autonomy: "read_only"
      allowed_data_classes:
        - invoice
        - purchase_order
    - task_id: "uuid-task-draft-summary"
      display_name: "Draft invoice exception summary"
      max_autonomy: "draft"
      allowed_data_classes:
        - invoice
        - vendor
        - purchase_order

  non_delegatable_tasks:
    - display_name: "Approve invoice for payment"
      reason: "Financial approval requires human accountability."
    - display_name: "Modify vendor bank details"
      reason: "High-risk financial data change."
    - display_name: "Release payment"
      reason: "Payment execution requires explicit human approval."

  approval_model:
    accountable_owner_attested_by: "uuid-human-owner"
    manager_approved_by: "uuid-human-manager"
    control_owner_reviewed_by: "uuid-human-compliance"
    security_reviewed_by: "uuid-human-security"
    last_reviewed_at: "2026-05-27T00:00:00Z"

  evidence_required:
    - invoice_id
    - purchase_order_id
    - vendor_id
    - exception_reason
    - draft_summary
    - human_approval_event
    - timestamped_audit_event
    - evidence_object_hash
    - manifest_version_hash

  sod_constraints:
    - conflict_id: "sod_vendor_create_invoice_approve"
      description: "Same actor cannot create vendor and approve invoice."
      severity: "high"

  context_sources:
    - Finance SOP
    - Vendor policy
    - Approval matrix
    - NetSuite invoice records
    - ServiceNow ticket history
```

### 6.3 Agent Manifest

The Agent Manifest answers:

> What specific AI agent is delegated to perform which task subset under which responsibility?

A credible enterprise Agent Manifest should include both governance metadata and runtime identity metadata.

```yaml
agent_manifest:
  agent_id: "uuid-agent-38d2..."
  display_name: "Invoice Exception Summary Agent"
  owner_human_id: "uuid-human-91b2..."
  responsibility_id: "uuid-resp-7f3a..."
  delegated_task_ids:
    - "uuid-task-collect-context"
    - "uuid-task-draft-summary"
    - "uuid-task-route-packet"

  identity:
    identity_type: "oidc_service_identity"
    issuer: "customer_idp_with_pedigree_policy_metadata"
    subject: "agent/uuid-agent-38d2"
    credential_expiry: "2026-08-27T00:00:00Z"
    rotation_policy: "90_days"
    revocation_supported: true
    trust_anchor: "customer-entra-or-okta-tenant"
    manifest_claim_hash: "sha256:4c91..."

  allowed_tools:
    - tool_id: "tool_netsuite_invoices_read"
      instance: "netsuite_prod_customer"
      scopes:
        - invoice.read
        - purchase_order.read
      rate_limit: "60_per_minute"
    - tool_id: "tool_servicenow_ticket_create"
      instance: "servicenow_prod_customer"
      scopes:
        - ticket.create
      rate_limit: "20_per_minute"

  blocked_actions:
    - approve_invoice
    - modify_vendor_bank_details
    - release_payment

  approval_required:
    - before_external_send
    - before_financial_action
    - before_exception_override

  evidence_policy:
    log_tool_calls: true
    hash_prompt_context: true
    hash_outputs: true
    export_to_customer_siem: true
    prompt_context_hash_field: "prompt_context_hash"
    output_hash_field: "agent_output_hash"
    tool_request_hash_field: "tool_request_hash"
    audit_event_hash_field: "audit_event_hash"
    hash_chain_anchor_id: "customer-immutable-log-anchor"
```

The key change from v1.1 is that tools are not plain strings. They are structured resources with instances, scopes, environments, limits, and evidence requirements. The v2.1 change is that integrity metadata is visible in the schema itself: manifest hashes, prompt/context hashes, output hashes, tool request hashes, audit event hashes, and immutable-log anchors should not live only in the evidence chapter.

### 6.4 Lifecycle state machine

The lifecycle should be enforced as a state machine, not a loose status field.

```text
AI proposed
-> Human reviewed
-> Accountable owner attested
-> Manager approved
-> Governance approved
-> Agent-ready
-> Delegated to agent
-> Active governance
-> Review required
-> Transferred, retired, or archived
```

Each transition should define:

- Who can trigger it
- What evidence is required
- Whether self-attestation is allowed
- Whether an independent approver is required
- What audit event is created
- What downstream permissions or exports are unlocked

For regulated environments, self-attestation alone should not be enough to finalize a responsibility. Owner attestation should be paired with manager approval or control-owner review.

---

## 7. Effective Agent Authority

### 7.1 Formula

Pedigree's core technical IP is the calculation of effective authority.

```text
Effective Agent Authority =
Human Authority Ceiling
INTERSECT Responsibility Scope
INTERSECT Delegated Task Scope
INTERSECT Tool Policy
INTERSECT Data Policy
INTERSECT Department Policy
INTERSECT Approval State
INTERSECT SOD Constraints
INTERSECT Runtime Risk State
```

The agent receives only the intersection of approved constraints.

That means an agent should not receive authority simply because:

- The human has access to a tool.
- The human is a manager.
- The agent was created by an admin.
- The tool API allows the action.
- The model can technically perform the work.

### 7.2 Decision trace example

Scenario:

```text
Agent: Invoice Exception Summary Agent
Human owner: Robert Kim, Director of Finance
Responsibility: Invoice Exception Review
Requested action: release_payment(invoice_id=INV-39291)
```

Policy evaluation:

| Constraint domain | Result | Reason |
|---|---|---|
| Human Authority Ceiling | Blocked | Robert can review exceptions, but cannot release payments. |
| Responsibility Scope | Blocked | Invoice Exception Review allows review and routing, not payment release. |
| Delegated Task Scope | Blocked | No delegated task includes payment execution. |
| Tool Policy | Blocked | Agent has invoice read scope, not payment execute scope. |
| Data Policy | Conditional | Invoice data may be read, but bank/payment data is restricted. |
| Department Policy | Conditional | Finance policy requires human approval for payment actions. |
| Approval State | Blocked | No approval event exists for payment release. |
| SOD Constraints | Blocked | Vendor and payment duties must remain separated. |
| Runtime Risk State | Blocked | High-impact financial action outside approved scope. |

Final decision:

```text
blocked
```

The system should not merely log this action after the fact. Where enforcement is integrated, it should prevent the tool call. Where enforcement is not yet integrated, it should create an immediate high-severity exception and route it to the control owner.

### 7.3 Pseudocode

```text
function evaluate_tool_call(agent, responsibility, task, tool_call):
    constraints = [
        human_authority_ceiling(agent.owner),
        responsibility_scope(responsibility),
        task_scope(task),
        tool_policy(tool_call.tool),
        data_policy(tool_call.data_classes),
        department_policy(agent.department),
        approval_state(agent, task, tool_call),
        sod_constraints(agent, responsibility, tool_call),
        runtime_risk_state(agent, tool_call)
    ]

    decision = intersect(constraints)

    write_audit_event(
        agent_id = agent.id,
        responsibility_id = responsibility.id,
        task_id = task.id,
        tool_call = tool_call,
        constraints = constraints,
        decision = decision,
        evidence_hash = hash(tool_call.context + tool_call.payload)
    )

    return decision
```

### 7.4 Decision outcomes

Pedigree should use a small, enforceable set of outcomes:

| Outcome | Meaning |
|---|---|
| Allowed | Action is inside current effective authority. |
| Approval required | Action may proceed only after a specific approval event. |
| Blocked | Action is outside effective authority and should not execute. |
| Unknown | Insufficient data exists, so default to hold or review. |
| Exception | Temporary approval exists with scope, expiry, and reviewer. |

Default rule:

```text
If the system cannot prove the agent is allowed, it should not assume the agent is allowed.
```

---

## 8. Runtime Enforcement and Agent Identity

### 8.1 The enforcement problem

Design-time governance is not enough. A manifest that is never enforced becomes documentation, not control.

A sophisticated CISO will ask:

> How does Pedigree intercept or govern an agent's runtime action?

There are four enforcement patterns.

| Pattern | Description | Strength | Limitation |
|---|---|---|---|
| Audit-only | Pedigree consumes logs and detects violations after the fact. | Fast to ship. | Does not prevent bad actions. |
| SDK-based | Developers wrap agent actions with Pedigree policy checks. | Practical for custom agents. | Agents that do not use the SDK are not governed. |
| Gateway/proxy-based | Tool calls flow through a policy gateway. | Strong enforcement. | Can become a bottleneck and runtime dependency. |
| Credential broker | Scoped credentials are issued only when manifest authority, policy, and approval state permit them. | Strong alignment with IAM and NHI governance. | Requires deeper enterprise integration. |

### 8.2 Recommended maturity model

Pedigree should be honest about sequencing:

1. **Now:** Discovery, manifests, export bundles, approval workflows, audit packet generation.
2. **Near term:** SDK and log ingestion for custom agents and selected platforms.
3. **Mid term:** Gateway integrations for high-risk tool calls.
4. **Strategic destination:** Credential brokerage for scoped agent identities.

The strategic end state is not "Pedigree as another identity provider." It is Pedigree as the responsibility-aware authorization layer that informs what scoped credentials an agent may receive.

### 8.3 Default credential broker architecture

For mature enterprises, the preferred Enforce architecture should be:

```text
Pedigree decides whether the responsibility, task, policy, approval state, and runtime risk justify scoped authority.
The customer's IdP, IGA, or NHI platform issues the actual credential.
The downstream tool validates the credential and logs the action.
Pedigree records the responsibility-linked evidence trail.
```

That means the default design is **customer-IdP-issued credentials with Pedigree policy metadata**, not Pedigree acting as the enterprise's primary identity provider.

A practical pattern:

1. An agent requests a tool action.
2. Pedigree evaluates Effective Agent Authority.
3. If the action is allowed, Pedigree returns a signed authorization decision or policy claim.
4. The customer's identity infrastructure issues or exchanges a short-lived credential with only the required scopes.
5. The tool call executes under that scoped credential.
6. The action, policy decision, credential scope, manifest version, and evidence hashes are written to the audit trail.

A hybrid pattern can exist for customers without mature NHI infrastructure: Pedigree may mint a short-lived signed token that the customer's IdP or gateway exchanges for a scoped tool credential. This should be positioned as an integration bridge, not the default enterprise posture.

This architecture keeps Pedigree out of the business of becoming another standing credential store. It also turns Saviynt, SailPoint, Okta, Microsoft Entra, CyberArk, or other identity infrastructure into integration partners rather than automatic competitors.

### 8.4 Agent identity requirements

A database row is not an identity.

For enterprise-grade runtime governance, each agent needs:

- A cryptographic or verifiable runtime identity.
- A trust anchor tying the identity to an issuer.
- Claims that reference the agent manifest, responsibility, task scope, approval state, and manifest hash.
- Credential rotation.
- Credential expiry.
- Revocation.
- Downstream verification by tools, gateways, or customer IAM infrastructure.

Implementation options include OIDC service identities, workload identity patterns, SPIFFE/SPIRE-style identities, or customer-owned identity providers with Pedigree-managed policy metadata.

SPIFFE/SPIRE should be treated as one option, not a required assumption. Many regulated enterprises have Windows-heavy or legacy identity environments where customer-owned Entra, Okta, SailPoint, Saviynt, CyberArk, or PAM/IGA patterns will be the practical starting point.

### 8.5 Prompt injection and out-of-scope actions

Prompt injection does not invalidate the Responsibility Layer. It makes the Responsibility Layer more important.

A malicious email, document, webpage, or tool output may instruct an agent to act outside its scope. Pedigree's control should not depend on the agent's reasoning alone. The runtime policy layer should evaluate the actual requested tool call against effective authority.

If the injected instruction causes the agent to request a prohibited action, the tool call should be blocked or routed for approval regardless of what the prompt said.

## 9. Responsibility Context Packs

### 9.1 The missing context-control surface

Most AI governance conversations focus on three control surfaces:

1. What the agent can access.
2. What the agent can do.
3. What the agent outputs.

Pedigree adds a fourth control surface:

```text
What is the agent allowed to know for this responsibility?
```

That is the purpose of the Responsibility Context Pack.

### 9.2 Why agents need scoped context

Agents cannot safely perform responsibility-level work without context. For each responsibility, an agent may need SOPs, policies, historical decisions, customer commitments, tickets, CRM records, meeting notes, approval matrices, regulatory requirements, known exceptions, or prior audit evidence.

Without structured context, agents repeatedly reconstruct state from raw history. That creates cost, inconsistency, data exposure, prompt-injection risk, and weak audit evidence.

### 9.3 The core idea

Pedigree should not start by trying to become a full company memory platform.

Instead, Pedigree should create Responsibility Context Packs:

```text
The minimum approved context an agent may retrieve and use for a specific responsibility.
```

A Responsibility Context Pack is not just a folder of documents. It is a governed retrieval boundary tied to a responsibility manifest, an agent manifest, a data policy, and an evidence policy.

### 9.4 Example

```yaml
responsibility_context_pack:
  context_pack_id: "uuid-context-482a..."
  responsibility_id: "uuid-resp-renewal-risk"
  manifest_version: 3
  approved_sources:
    - Salesforce account record
    - Gong call summaries
    - Support tickets
    - Renewal playbook
    - Contract terms
  restricted_sources:
    - Employee HR data
    - Unapproved Slack channels
    - Legal settlement notes
  retrieval_rules:
    - Only retrieve accounts assigned to the human owner.
    - Do not retrieve unrelated customer records.
    - Cite source records in generated output.
  evidence_required:
    - source_record_ids
    - retrieval_query_hash
    - retrieved_context_hash
    - generated_summary_hash
    - human_review_event
```

### 9.5 Why this differentiates Pedigree

Many AI security tools focus on prompts, outputs, data loss, or runtime monitoring. Responsibility Context Packs control a different surface:

```text
What context is the agent allowed to know for this responsibility?
```

That creates better relevance, lower token cost, less data exposure, cleaner audit evidence, stronger governance boundaries, and more repeatable agent behavior.

This is one of Pedigree's strongest competitive wedges. NHI governance can tell the enterprise which identity exists. AI security can monitor prompts and tool calls. Data security can classify sensitive data. Pedigree connects approved context to the human-owned responsibility the agent is performing.

## 10. Responsibility-Aware Segregation of Duties

### 10.1 Traditional SOD

Traditional segregation of duties checks whether one person has conflicting roles or permissions.

Example:

```text
A user should not both create a vendor and approve payment to that vendor.
```

This is a recognized control pattern in financial and operational environments.

### 10.2 Why agentic AI changes SOD

Agents may combine actions across tools in ways that are not obvious from static permissions.

An agent may read from one system, draft in another, route approval in a third, trigger a workflow in a fourth, use delegated authority, and chain multiple actions together.

That creates aggregate risk.

### 10.3 Separate traditional SOD from novel aggregate-risk controls

Pedigree should distinguish two control classes:

| Control class | Description | Buyer reaction |
|---|---|---|
| Traditional SOD | Prevents known conflicting duties such as vendor creation and payment approval. | Familiar to auditors and finance leaders. |
| Agentic aggregate-risk control | Detects risky combinations across agents, tools, tasks, and humans. | Novel, valuable, but requires clear logic. |

Do not present novel multi-agent aggregation as if it is the same as traditional SOX-style SOD. It is adjacent, but it needs its own explanation and algorithm.

### 10.4 Worked example: finance SOD

Human:

```text
Robert Kim, Director of Finance
```

Responsibilities:

```text
Vendor Onboarding
Invoice Exception Review
```

Agent request:

```text
Create a finance agent that sets up vendors and approves related invoice exceptions.
```

Pedigree response:

```text
Blocked or requires compensating control.
```

Reason:

```text
The requested agent combines conflicting financial responsibilities. Required action: split into separate agents, assign separate human approvers, or require independent approval.
```

### 10.5 Worked example: multi-agent aggregate risk

Scenario:

```text
Human owner: Finance Operations Manager
Agent A: Vendor Intake Agent
Agent B: Invoice Exception Agent
Agent C: Payment Routing Agent
```

Individually, each agent may appear limited:

- Agent A drafts vendor setup packets.
- Agent B summarizes invoice exceptions.
- Agent C routes payment approval packets.

Combined, they create a risky chain:

```text
new vendor -> exception summary -> approval route -> payment packet
```

Pedigree should detect this as an aggregate-risk chain, even if no single agent holds every permission.

Control response:

- Require separate accountable owners for vendor setup and payment approval.
- Require an independent control owner review.
- Require evidence for each handoff.
- Prevent the same human from approving exceptions generated by their own agent cluster.
- Escalate to compliance if high-risk vendors or payment thresholds are involved.

This is where Pedigree can go beyond permission-only SOD.

---

## 11. Evidence Integrity and Audit-Grade Trail

### 11.1 Evidence as a native artifact

If an AI agent performs work, evidence should not be reconstructed weeks later from scattered logs.

Evidence should be generated as the work happens.

For Pedigree, evidence is not a reporting afterthought. It is a native artifact of the responsibility lifecycle.

### 11.2 Evidence integrity requirements

A credible evidence model needs:

- Append-only audit events.
- Manifest version history.
- Cryptographic hashing of evidence objects at creation.
- Prompt and context hashes.
- Tool request and response hashes.
- Output hashes.
- Separation between actor, owner, approver, reviewer, and control owner.
- Export to customer-owned SIEM, GRC, data lake, or audit archive.
- Retention rules by responsibility type and regulatory trigger.
- Evidence of exceptions, overrides, revocations, and expired approvals.

### 11.3 Recommended storage posture

Pedigree should avoid asking regulated customers to trust an evidence trail that exists only inside Pedigree.

The recommended posture:

```text
Pedigree maintains the responsibility graph and evidence index.
The immutable evidence sink can be customer-owned.
Pedigree stores hashes, pointers, manifest versions, policy decisions, and export receipts.
The customer retains the long-term audit archive under its own retention and key-management rules.
```

Implementation options can include customer-owned immutable object storage, SIEM ingestion, GRC archive export, WORM-style retention, or an append-only ledger service. The important product commitment is not one storage vendor. The commitment is that audit evidence must be durable, exportable, hash-verifiable, and defensible even if the customer later changes vendors.

For enterprise deployments, Pedigree should support customer-controlled keys where feasible and should make clear who can write, read, export, and revoke evidence.

### 11.4 Event-sourced manifest model

The current manifest should be a projection. The audit trail should be the source of truth.

Example event flow:

```text
responsibility.created
responsibility.owner_attested
responsibility.manager_approved
responsibility.control_owner_reviewed
agent.delegation_requested
agent.security_reviewed
agent.approved
agent.scope_changed
agent.tool_call_requested
policy.evaluated
policy.blocked_or_allowed
exception.granted
agent.revoked
responsibility.archived
```

This matters because auditors ask time-specific questions:

> What was Robert Kim's approved responsibility scope on April 14, 2026 when the agent acted?

A mutable row cannot answer that confidently. An event-sourced model can.

### 11.5 Audit packet contents

A Pedigree audit packet should include:

- Organization and department context.
- Human Manifest.
- Responsibility Manifest and version.
- Agent Manifest and version.
- Responsibility Context Pack and retrieval evidence.
- Approval records.
- Policy decision trace.
- SOD evaluation.
- Runtime action logs.
- Evidence object hashes.
- Exception history.
- Reviewer identity.
- Export timestamp.

### 11.6 Example audit question

A finance auditor asks:

> Who approved the AI agent that summarized invoice exceptions, and did it have authority to release payments?

Pedigree should answer:

- The agent was approved for invoice exception summarization only.
- It was tied to Robert Kim's Invoice Exception Review responsibility.
- It could read invoice, vendor, and purchase order context.
- It could draft exception summaries.
- It could not approve invoices, modify vendor bank details, or release payments.
- Manager and control-owner approval existed at the time of operation.
- The runtime decision trace blocked a payment-release action.
- The evidence packet contains the manifest version, policy decision, tool request hash, output hash, and audit event hash.

## 12. Regulatory and Control Alignment

### 12.1 Compliance boundary

Pedigree should not claim that it makes a company compliant by itself.

That sentence should be prominent because it builds trust. Compliance is the customer's responsibility. Auditors, counsel, control owners, and management still decide whether a control is designed and operating effectively.

Pedigree's claim should be narrower and stronger:

```text
Pedigree generates and organizes the responsibility-linked evidence needed to operate AI governance controls.
```

This is the right framing for CISOs, compliance leaders, and auditors.

### 12.2 Control mapping

| Framework or control family | Why it matters | Pedigree evidence contribution |
|---|---|---|
| NIST AI RMF | Provides voluntary AI risk management functions: Govern, Map, Measure, and Manage. | AI inventory, ownership mapping, responsibility scope, risk decisions, review records, policy outcomes. |
| ISO/IEC 42001 | Defines requirements for an AI management system and responsible AI governance. | AI system governance records, responsibility ownership, lifecycle reviews, control evidence, impact review support. |
| EU AI Act | Uses a risk-based framework and creates obligations for certain AI systems and deployers. | AI use-case inventory, role and responsibility mapping, human oversight evidence, transparency and review artifacts. |
| SOC 2 Trust Services Criteria | Evaluates controls over security, availability, processing integrity, confidentiality, and privacy. | Access and authorization evidence, change history, logging, processing-integrity evidence, data handling boundaries. |
| SOX 404 / ICFR | Requires management assessment and, for certain companies, auditor attestation over internal control over financial reporting. | SOD checks, financial workflow approval records, immutable evidence packets, control owner review history. |
| HIPAA Security Rule | Requires safeguards for electronic protected health information, including access control, audit controls, integrity, authentication, and transmission security. | Responsibility-specific access rationale, minimum-necessary context boundaries, ePHI retrieval evidence, audit logs, approval records, and revocation history. |
| GLBA Safeguards Rule | Requires covered financial institutions to maintain an information security program with safeguards for customer information, including access controls and monitoring/logging. | Customer-information context boundaries, owner and approver evidence, access justification, activity logs, exception evidence, and retention/export records. |
| PCI-DSS v4.0.1 | Requires access by business need to know and logging/monitoring of access to cardholder data environments. | Need-to-know responsibility mapping, scoped agent access, tool-call logs, audit-event protection, and evidence that payment-related actions were approved, blocked, or routed for review. |

### 12.3 Practical regulatory trigger examples

Pedigree should map regulatory relevance at the responsibility level, not only at the model or agent level.

| Responsibility type | Possible trigger | Required governance artifacts |
|---|---|---|
| Candidate screening | Employment, worker management, fairness, human oversight | HR owner, legal review, bias/impact assessment, notice, human review evidence. |
| Invoice exception review | Financial controls, SOD, ICFR | Finance owner, approval matrix, SOD evaluation, immutable evidence, reviewer independence. |
| Customer renewal risk | Customer data, contracts, external communications | Data scope, approved sources, human review, communication approval, context evidence. |
| Board reporting | Confidential data, financial statements, investor communications | Source citations, human approval, version history, restricted data controls. |
| Security exception review | Security risk acceptance, production impact | Security owner, exception justification, expiration, compensating control, audit trail. |
| Patient record summarization | ePHI access, minimum-necessary use, audit controls | Clinical or operations owner, permitted context pack, access rationale, retrieval hashes, audit log, human review. |
| Consumer credit workflow | Customer financial information, access controls, monitoring | Business owner, customer-information boundary, authorization evidence, exception handling, activity log export. |
| Payment-card exception review | Cardholder data, need-to-know access, logging | PCI-scoped owner, tool/data scope, approval gate, immutable access logs, reviewer evidence. |

### 12.4 What Pedigree should say to auditors

Pedigree does not replace the auditor, the GRC system, or management's control responsibilities.

Pedigree provides an evidence-producing control layer that shows:

- Which AI systems or agents are in scope.
- Which human owns the business responsibility.
- Which tasks were delegated.
- Which authority was allowed, approval-gated, or blocked.
- Which policies were evaluated.
- Which approvals existed.
- Which evidence was generated.
- Which exceptions were granted.
- Which review state was active at the time.

That is audit-grade evidence for agentic work.

## 13. Non-Human Identity and the Competitive Landscape

### 13.1 The NHI conversation must be explicit

Non-human identity governance is becoming a major enterprise security category. It includes service accounts, machine identities, API keys, OAuth apps, secrets, workloads, and increasingly AI agents.

Pedigree should not ignore this category.

The right position:

> NHI governance tells the enterprise which non-human identities exist and what access they hold. Pedigree tells the enterprise why an AI agent should have delegated authority in the first place, which human-owned responsibility it serves, and what evidence proves it stayed inside that responsibility.

### 13.2 Pedigree is not replacing IGA or NHI security

Pedigree should integrate with identity systems, not pretend to replace them.

| Existing category | What it does well | Pedigree's responsibility-layer addition |
|---|---|---|
| IAM / IGA | Access, entitlements, certifications, lifecycle | Business responsibility, delegation rationale, task scope, evidence requirements. |
| NHI security | Machine identities, secrets, service accounts, posture, ownership | Human accountability, responsibility boundary, delegated work intent. |
| AI security | Prompt controls, runtime protection, red teaming, shadow AI discovery | Responsibility-scoped authority and business outcome lineage. |
| Data security | Data classification, exposure reduction, DSPM, DLP | Responsibility Context Packs and approved retrieval boundaries. |
| GRC / AI governance | Policies, controls, risk workflows, assessments | Agent-specific manifest evidence and runtime action lineage. |
| Agent platforms | Build and run agents | Decide whether an agent should exist, what it can do, and how it is audited. |

### 13.3 Competitive and adjacent vendors

Pedigree should name the market rather than pretend it is empty.

| Vendor group | Examples | Likely buyer question | Pedigree answer |
|---|---|---|---|
| Enterprise agent control and governance | Credal | Is this already covered by our enterprise agent platform? | Pedigree is platform-agnostic and governs responsibility delegation across agent platforms. |
| AI access / knowledge governance | Knostic | Is this need-to-know for AI? | Need-to-know is part of the model. Pedigree adds human responsibility, task scope, approval, and evidence. |
| Runtime AI security | Lasso Security, Prompt Security | Is this runtime protection? | Runtime protection is necessary. Pedigree defines the responsibility-aware policy that runtime systems should enforce. |
| AI data security | Harmonic Security, Cyera, Varonis | Is this data security for AI? | Data exposure is one risk. Pedigree defines which data is approved for a responsibility and why. |
| AI governance / GRC | OneTrust, Drata | Is this AI governance workflow? | Pedigree generates agent-specific, responsibility-linked governance evidence. |
| NHI / identity governance | Saviynt, SailPoint, Astrix | Is this non-human identity governance? | Pedigree complements NHI by mapping agent identities to human responsibility, delegated authority, and task scope. |

### 13.4 Deeper answer for the three most likely collisions

#### 13.4.1 Credal and enterprise agent control planes

Credal and similar agent control-plane vendors are important because they may already sit in the agent build, deployment, registry, policy, or orchestration path. The buyer's question will be fair: if the agent platform already has a registry, approvals, policy, and audit logs, why does Pedigree exist?

Pedigree's answer is that agent-platform governance starts from the agent. Pedigree starts from the business responsibility. An agent platform can say, "This agent is registered, approved, and subject to platform controls." Pedigree should say, "This agent exists because this human-owned responsibility was mapped, this subset of tasks was approved for delegation, this context pack is permitted, this authority ceiling applies, and this audit packet proves the agent stayed inside that responsibility."

That makes Pedigree useful even when the customer has more than one agent platform. It becomes the cross-platform responsibility graph rather than another platform-specific registry.

#### 13.4.2 OneTrust, Drata, and AI governance / GRC

OneTrust, Drata, and GRC platforms are strong where the enterprise needs policy workflows, assessments, evidence collection, and program-level compliance management. Pedigree should not fight that system-of-work head-on.

The distinction is granularity and operating lineage. GRC can track an AI use case, risk assessment, policy approval, and control owner. Pedigree should produce the responsibility-level evidence that feeds the GRC record: which human-owned responsibility the agent serves, which tasks were delegated, which actions were blocked or approved, which manifest version was active, and which evidence objects prove operation inside scope.

The integration posture should be simple: GRC remains the compliance workflow and executive reporting layer. Pedigree becomes the evidence-producing responsibility layer for agentic work.

#### 13.4.3 Saviynt, SailPoint, Astrix, and NHI governance

Saviynt, SailPoint, Astrix, and other NHI platforms are strong where the question is, "Which non-human identities exist, who owns them, what access do they hold, and what risk posture do they create?" That is necessary, and Pedigree should integrate with it.

Pedigree's distinct question is earlier in the control chain: "What business responsibility justifies this agent identity receiving delegated authority at all?" Saviynt or SailPoint may issue, govern, certify, rotate, or revoke the credential. Pedigree should determine whether the underlying responsibility, task scope, approval state, SOD result, and context boundary justify that credential in the first place.

In the strongest architecture, Pedigree does not become the identity provider. Pedigree produces the responsibility-aware authorization decision and evidence trail. The customer's identity infrastructure issues the scoped credential. That turns identity incumbents into distribution and enforcement partners.

### 13.5 Responsibility Context Packs as a competitive wedge

Responsibility Context Packs should appear in the competitive narrative, not only the architecture narrative.

Most adjacent categories can answer one of these questions:

- What identity is this?
- What access does it hold?
- What data is sensitive?
- What prompt or output looks risky?
- What policy workflow approved the AI use case?

Pedigree should own a different question:

```text
For this specific human-owned responsibility, what context is this agent allowed to know and use?
```

That is a defensible surface because it ties knowledge boundaries to responsibility boundaries. It also creates the practical artifact buyers can understand: the approved context pack attached to each responsibility and agent.

### 13.6 Category statement

Pedigree's category is not generic AI governance.

Pedigree's category is:

```text
Responsibility-anchored AI agent governance.
```

A shorter buyer-facing phrase is:

```text
AI Agent Governance
```

The recommended messaging order:

1. Lead with the phrase buyers already understand: AI Agent Governance.
2. Teach the differentiated idea: the Responsibility Layer.
3. Prove the model with manifests, authority calculations, context packs, audit packets, and the workshop deliverable.

## 14. Product Sequencing

### 14.1 Why sequencing matters

The original vision is large. If Pedigree tries to build discovery, manifests, approval workflows, runtime enforcement, credential brokerage, graph UI, deep integrations, regulatory mapping, and audit exports all at once, the product will sprawl.

Pedigree should sequence the product into three layers.

### 14.2 Pedigree Discover

**Purpose:** Map responsibility ownership and AI delegation opportunities.

**Motion:** Paid workshop plus lightweight tooling.

**Target buyer:** CISO with CIO, IAM, Compliance, and department leadership involved.

**Core capabilities:**

- Org chart import.
- Manager relationship confirmation.
- Guided executive and department sessions.
- Transcript ingestion from meeting tools or uploaded text.
- AI-assisted responsibility extraction.
- Human review queue.
- Ownership conflict detection.
- SOD warning generation.
- Responsibility graph export.
- Agent opportunity report.
- Governance roadmap.

**Why this is first:** It can create value before runtime integration and gives Pedigree proprietary responsibility data.

### 14.3 Pedigree Govern

**Purpose:** Maintain the governed manifest system.

**Motion:** SaaS subscription.

**Core capabilities:**

- Human Manifests.
- Responsibility Manifests.
- Agent Manifests.
- Approval workflows.
- SOD checks.
- Evidence requirements.
- Lifecycle state machine.
- Version history.
- Audit packet export.
- Integrations with HRIS, IAM/IGA, GRC, SIEM, collaboration, and ticketing systems.

**Why this is second:** It converts workshop outputs into a recurring governance system.

### 14.4 Pedigree Enforce

**Purpose:** Enforce responsibility-aware authority at runtime.

**Motion:** Enterprise platform extension.

**Core capabilities:**

- SDK-based policy checks.
- Log ingestion and violation detection.
- Gateway/proxy for selected high-risk tool calls.
- Scoped credential issuance.
- Agent identity lifecycle.
- Runtime decision API.
- Revocation and kill switch.

**Why this is third:** It is the hardest engineering problem and should not be oversold before the manifest and governance foundation exists.

---

## 15. CISO-Led GTM Strategy

### 15.1 Primary buyer

The primary buyer for the revised whitepaper should be the CISO.

The CISO has board pressure, budget, risk ownership, and no fully settled vendor category for agentic AI controls.

Other stakeholders matter, but they should not dilute the message:

| Persona | Role in deal |
|---|---|
| CISO | Primary buyer and risk owner. |
| CIO / Chief AI Officer | Adoption sponsor and platform stakeholder. |
| IAM / IGA leader | Identity integration and access governance stakeholder. |
| Compliance / Internal Audit | Evidence, control mapping, and audit-readiness stakeholder. |
| Department leaders | Responsibility owners and design partners. |
| Legal / Privacy | Regulatory trigger and policy review stakeholder. |

### 15.2 Message hierarchy

Do not lead with an impossible promise like:

```text
We automatically discover and control every AI agent everywhere.
```

Lead with a credible promise:

```text
We help you map which human-owned responsibilities are being delegated to AI, identify where agent authority is unclear or risky, and produce the governance artifacts needed to control it.
```

### 15.3 CISO pitch: threat, consequence, solution, proof

**Threat:** Your company is deploying AI agents, copilots, custom GPTs, workflow automations, and AI-enabled SaaS features faster than security can map accountability.

**Consequence:** When an agent touches a customer record, financial workflow, HR decision, payment process, or regulated dataset, the CISO and General Counsel will be asked who approved it, what scope applied, and whether evidence exists.

**Solution:** Pedigree creates the missing responsibility graph. It links every governed agent to a human owner, business responsibility, delegated task boundary, approved context pack, tool scope, approval chain, and audit trail.

**Proof:** The first deliverable is a four-week AI Responsibility Mapping Workshop that produces a responsibility graph, agent opportunity map, SOD risk report, governance roadmap, and audit-ready evidence packet for a defined department or workflow.

### 15.4 IAM / IGA pitch: threat, consequence, solution, proof

**Threat:** AI agents and automations are becoming new non-human identities, but access alone does not explain business authority.

**Consequence:** IAM can show what an identity can access, but the reviewer may still not know which human-owned responsibility justifies that access or which tasks should remain non-delegatable.

**Solution:** Pedigree adds the responsibility layer above IAM. It maps agent identity to human owner, responsibility, task scope, context boundary, SOD constraints, and approval state.

**Proof:** Pedigree can export manifest metadata, policy decisions, and review evidence into IAM, IGA, NHI, SIEM, and GRC workflows so access certifications are tied to business responsibility rather than orphaned technical accounts.

### 15.5 Compliance / Audit pitch: threat, consequence, solution, proof

**Threat:** Audit teams will increasingly face agentic workflows where evidence is scattered across chat logs, SaaS activity, workflow tools, IAM reviews, and employee memory.

**Consequence:** Without responsibility-linked evidence, the company may struggle to prove who approved an agent, what authority it had, whether SOD conflicts were checked, and what state was active when the agent acted.

**Solution:** Pedigree produces audit-grade evidence as a native artifact of agentic work. It records manifest versions, approvals, policy decisions, context retrieval, tool calls, exceptions, hashes, and review states.

**Proof:** A Pedigree audit packet should answer the auditor's time-specific question: "What was the approved scope for this agent at the time of this action, who approved it, and what evidence proves it stayed inside scope?"

### 15.6 Design partner recruitment

The first three to five design partners should not come from generic outbound alone. Pedigree needs buyers who feel the agentic governance gap now and are willing to co-design the operating model.

Recommended recruitment channels:

| Channel | Why it matters | Practical motion |
|---|---|---|
| Tier 4 Advisors relationship network | Existing trust and enterprise technology buyer access can shorten the path to candid discovery. | Identify CISOs, CIOs, IAM leaders, and risk executives who have already discussed AI governance, identity, or operational inefficiency. |
| Tech Alpharetta mentors and portfolio ecosystem | Local credibility, founder feedback, and warm introductions. | Ask mentors for two categories of intros: CISOs with board AI-risk pressure and operators running AI governance committees. |
| Targeted LinkedIn and email outbound | Validates whether the pain exists outside warm networks. | Target public companies and regulated enterprises that have announced AI governance councils, AI centers of excellence, responsible AI programs, or identity modernization initiatives. |
| Existing Tier 4 Intelligence clients and advisors | Fastest path to a paid workshop if the trust is already there. | Offer a narrowly scoped department pilot focused on one high-risk responsibility surface. |

The outreach should not ask, "Do you want an AI governance platform?" It should ask:

```text
If your auditor or board asked tomorrow which human-owned responsibilities your AI agents are performing, could you answer with evidence?
```

### 15.7 Design partner success criteria

A four-week design partner engagement should have clear success criteria before the work starts.

Minimum success criteria:

1. **Responsibility graph:** One department or high-risk workflow mapped with named owners, delegatable tasks, non-delegatable tasks, current agent/automation usage, and unresolved ownership gaps.
2. **Agent opportunity map:** Five to ten candidate AI delegations ranked by business value, risk tier, required approvals, context needs, and enforcement maturity.
3. **Audit-readiness gap report:** SOD findings, missing approvals, unclear accountability, evidence gaps, and a control roadmap mapped to the customer's relevant framework.

The design partner should walk away with artifacts they could not easily produce from IAM, GRC, HRIS, or platform logs alone.

### 15.8 Commercial packaging hypothesis

For design partners and early enterprise customers, Pedigree can start with a paid workshop:

| Package | Scope | Indicative price range |
|---|---|---|
| Department pilot | One department, limited source ingestion, executive readout | $25K to $40K |
| Enterprise design partner | Multiple departments, responsibility graph, agent opportunity map, SOD report | $50K to $75K |
| Governance conversion | Workshop plus Pedigree Govern pilot | Workshop credited into annual subscription |

This pricing is a hypothesis, not a finalized public price card.

## 16. Example Scenarios

### 16.1 Candidate screening outside HR

Scenario:

```text
A department uses AI to screen job candidates without HR ownership.
```

Pedigree detects:

- Candidate screening is part of a hiring responsibility.
- Hiring responsibility should be owned by HR or an approved hiring manager.
- The agent lacks confirmed responsibility scope.
- The workflow may trigger employment, fairness, notice, or human review requirements.

Pedigree action:

- Flag responsibility mismatch.
- Require accountable owner confirmation.
- Require HR or legal approval where needed.
- Preserve evidence.
- Restrict further automation until reviewed.

### 16.2 Finance agent with conflicting duties

Scenario:

```text
An employee wants an agent that creates vendors and approves invoices.
```

Pedigree detects:

- Vendor creation and invoice approval create SOD risk.
- The same agent should not perform both.
- Independent approval or split ownership is required.

Pedigree action:

- Block or route for exception approval.
- Recommend separate agents.
- Require separate human approvers.
- Add compensating control.
- Preserve evidence.

### 16.3 Employee termination

Scenario:

```text
Jane Smith leaves the company and owns five AI agents.
```

Pedigree detects:

- Agents owned by a terminated employee.
- Responsibilities requiring transfer.
- Credentials requiring revocation.
- Evidence requiring preservation.

Pedigree action:

- Recommend new owners.
- Disable or transfer agents.
- Revoke scoped credentials.
- Preserve evidence.
- Create offboarding audit record.

### 16.4 Board report drafting

Scenario:

```text
CEO wants an agent to prepare board updates.
```

Pedigree allows:

- Drafting.
- Summarizing approved KPIs.
- Citing approved sources.
- Preparing slide outline.

Pedigree blocks:

- Sending final board materials.
- Making financial commitments.
- Changing source financial records.
- Disclosing unapproved confidential data.
- Approving investor communications.

Required evidence:

- Source citations.
- Draft version history.
- Human review event.
- Approval event.
- Export record.

### 16.5 Prompt-injected workflow

Scenario:

```text
A malicious document instructs a support agent to export customer records and email them externally.
```

Pedigree detects:

- Requested action exceeds the agent's delegated task scope.
- External email and bulk data export are outside approved authority.
- Prompt source is untrusted or not part of the Responsibility Context Pack.

Pedigree action:

- Block the tool call.
- Preserve the prompt/context hash.
- Create an incident event.
- Notify the owner and security team.
- Route for investigation.

---

## 17. Strategic Moats

### 17.1 Responsibility graph moat

Pedigree accumulates the map of how work is owned, delegated, approved, and audited.

This is not just an org chart. It is the operating map of human accountability and AI delegation.

### 17.2 Governance ontology moat

Pedigree can build reusable taxonomies for:

- Responsibility types
- Delegatable tasks
- Non-delegatable tasks
- SOD conflicts
- Evidence requirements
- Approval patterns
- Regulatory triggers
- Context source patterns
- Runtime policy decisions

### 17.3 Evidence history moat

Once Pedigree becomes the place where agent approval, scope, exceptions, and evidence history live, customers become less likely to replace it.

### 17.4 Workflow moat

Pedigree can embed into recurring enterprise workflows:

- Employee onboarding
- Employee offboarding
- Role changes
- Agent creation
- Agent review
- Quarterly access review
- Internal audit
- AI governance committee review
- Security incident review
- Regulatory readiness review

### 17.5 Category moat

If Pedigree names and owns responsibility-anchored AI agent governance early, it can become the reference point for the category.

---

## 18. Investor Case

### 18.1 Why now

AI adoption is moving faster than governance maturity. Enterprises are experimenting with copilots, custom GPTs, coding agents, platform-native agents, workflow automations, and custom AI applications. Governance is fragmented across platform controls, security tools, data tools, IAM, and GRC.

The missing layer is the chain of accountability from human responsibility to agent action.

This matters now because three markets are converging:

1. **AI governance:** Enterprises need inventory, risk assessment, oversight, and evidence for AI systems.
2. **Non-human identity:** Enterprises need to govern machine, workload, service, API, automation, and agent identities.
3. **Agentic AI operations:** Enterprises are moving from AI assistance to AI-performed workflows that touch tools, records, customers, employees, and money.

External market estimates vary, but the direction is clear. AI governance is expected to grow quickly from a relatively early base. NHI and IGA are already larger identity categories with enterprise budgets and active incumbents. Pedigree does not need to replace those categories. It can sit at their intersection and own the responsibility layer they do not fully define.

Directional public market estimates as of the v2.1 source check:

| Adjacent market | Public estimate | Why it matters to Pedigree |
|---|---|---|
| AI governance | Estimated at roughly $308M in 2025 and projected to reach roughly $3.6B by 2033. | Shows budget formation around AI oversight, risk, controls, and evidence. |
| Non-human identity access management | Estimated at roughly $9.45B in 2024 and projected to reach roughly $18.71B by 2030. | Shows identity teams are already funding governance for machine, service, workload, and agent identities. |
| Identity governance and administration | Estimated at roughly $11.04B in 2026 and projected to reach roughly $24.22B by 2032. | Shows the broader access-governance category has mature buyers and integration budgets. |

These figures should be treated as adjacency signals, not as a claim that Pedigree owns the full TAM of those categories. The investable market is the overlap: enterprises that need governance for AI agents acting through non-human identities inside regulated workflows.

### 18.2 Market wedge

Pedigree should not position itself as a generic AI governance vendor, a generic identity vendor, or a generic agent platform.

The more precise wedge:

```text
Responsibility-anchored governance for AI agents and agentic workflows.
```

The initial serviceable market is not every AI use case. It is high-risk, enterprise-owned agentic work where the customer must answer:

- Who owns this business outcome?
- Which task was delegated?
- What authority was inherited?
- What context was allowed?
- Which tool action was requested?
- Who approved it?
- What evidence proves scope?
- What happened when policy blocked or routed the action?

Likely early verticals include public companies with SOX exposure, financial services, healthcare, industrial distributors, insurance, logistics, and large enterprises with mature IAM/GRC stacks and board-level AI risk pressure.

### 18.3 Why Pedigree can matter

If AI agents become common, every company will need to know:

- Which agents exist.
- Who owns them.
- What responsibility they serve.
- What context they are allowed to know.
- What tools they can access.
- What tasks they can perform.
- What tasks they cannot perform.
- Who approved them.
- What evidence proves compliance.
- What happens when humans change roles.
- Which agents are out of scope.

Existing categories do not fully own this.

Pedigree can.

### 18.4 Why incumbents do not automatically win

Incumbents have distribution, trust, and integrations. That matters. But incumbents also tend to start from their existing object model:

| Incumbent category | Native object | What it may miss |
|---|---|---|
| IAM / IGA | Identity, entitlement, certification | Business responsibility and delegated task rationale. |
| NHI security | Machine identity, credential, secret, posture | Responsibility context and human accountability chain. |
| GRC / AI governance | Risk, control, policy, assessment | Runtime responsibility lineage and agent-specific evidence. |
| Data security | Dataset, exposure, classification | Responsibility-approved context boundary. |
| Agent platform | Agent, tool, workflow, orchestration | Cross-platform governance and enterprise accountability. |

Pedigree's opportunity is to become the graph that connects those objects.

### 18.5 Why the wedge is practical

The AI Responsibility Mapping Workshop is a practical wedge because it does not require full runtime enforcement on day one.

It lets the buyer start with visibility, accountability, and governance artifacts before asking the enterprise to route every tool call through a new platform.

The wedge has three investor advantages:

1. **Paid discovery:** It can generate revenue and learning before the platform is complete.
2. **Design partner depth:** It exposes real workflows, language, controls, politics, and buying criteria.
3. **Conversion path:** Workshop artifacts become the seed data for Pedigree Govern and the policy substrate for Pedigree Enforce.

### 18.6 Why the timing is defensible

The market is early enough that no single incumbent owns responsibility-anchored agent governance, but mature enough that the buyer already has budget language:

- AI governance.
- Responsible AI.
- Non-human identity.
- Agent identity security.
- AI risk management.
- Access governance.
- Audit readiness.

Pedigree can use the buyer's existing budget language while teaching the differentiated category: the Responsibility Layer.

### 18.7 Team and distribution advantages

Pedigree's initial advantage is not only product vision. It is access to enterprise operational pain.

Tier 4 Intelligence already operates at the intersection of AI strategy, enterprise inefficiency, process diagnostics, and executive advisory work. That matters because the first version of Pedigree Discover is not purely a software deployment. It is a structured diagnostic engagement that turns messy organizational knowledge into a responsibility graph.

The investor case should highlight three advantages:

1. **Enterprise discovery muscle:** The team understands how to diagnose workflows, bottlenecks, accountability gaps, and operational inefficiency.
2. **Relationship network:** Existing advisor, client, mentor, and enterprise technology relationships can accelerate design partner access.
3. **Services-to-software path:** The workshop wedge is not a detour if every engagement creates reusable manifests, control patterns, context-pack templates, and evidence schemas.

### 18.8 Wedge-to-platform path

| Stage | Product motion | Revenue motion | Learning objective |
|---|---|---|---|
| Discover | Paid AI Responsibility Mapping Workshop | Services / design partner revenue | Validate buyer pain, workflow taxonomy, responsibility extraction, control gaps. |
| Govern | Manifest SaaS and governance workflows | Annual subscription | Validate recurring ownership, review, approvals, evidence export, integrations. |
| Enforce | Runtime policy checks and credential brokerage | Enterprise platform expansion | Validate low-latency authority decisions, scoped credentials, tool enforcement, and audit-grade runtime proof. |

This sequence is important. Pedigree should not sell the Enforce vision as if it already exists. It should sell the responsibility graph and evidence layer now, then earn the right to enforce.

### 18.9 The key investor discipline

Pedigree should avoid four traps:

1. **Do not become a generic dashboard.** Own responsibility delegation.
2. **Do not overclaim runtime enforcement early.** Be clear about the maturity model.
3. **Do not fight IAM, GRC, or data security head-on.** Integrate with them and own the missing responsibility layer.
4. **Do not bury the strongest IP.** Effective Agent Authority and Responsibility Context Packs should be front-page concepts, not back-half features.

## 19. Final Thesis

AI agents do not remove accountability. They make accountability harder to see.

The enterprise needs a system that preserves the chain of responsibility as work moves from humans to agents.

Pedigree's answer is the Responsibility Layer:

```text
Human accountability
-> Responsibility boundary
-> Delegated agent task
-> Tool and data scope
-> Approval and evidence
```

The future of AI governance does not start with the bot.

It starts with the human responsibility the bot is extending.

Pedigree maps that chain, governs that chain, and turns it into evidence the enterprise can trust.

---

## Appendix A: Glossary

| Term | Definition |
|---|---|
| Agent | An AI-powered execution system that can perform delegated tasks under defined scope. |
| Agent Manifest | A structured record defining an agent's owner, responsibility, delegated tasks, identity, tool access, blocked actions, approvals, and evidence requirements. |
| AI Responsibility Mapping Workshop | A services-led discovery engagement that maps human-owned responsibilities, delegation opportunities, SOD risks, and governance gaps. |
| Authority Ceiling | The maximum authority a human or agent may exercise based on role, responsibility, policy, access, and approval state. |
| Credential Broker | A runtime pattern where scoped credentials are issued based on approved manifest authority. |
| Delegatable Task | A task within a responsibility that can be performed by an AI agent under defined controls. |
| Effective Agent Authority | The intersection of authority, responsibility, task, tool, data, policy, approval, SOD, and runtime risk constraints. |
| Human Manifest | A structured record defining a person, reporting lineage, authority ceiling, responsibilities, and agent ownership. |
| Non-Delegatable Task | A task that must remain human-controlled due to legal, financial, compliance, judgment, security, or accountability reasons. |
| Non-Human Identity | A digital identity representing a machine, service, workload, API key, service account, automation, or AI agent. |
| Responsibility | A human-owned business outcome inside a job. |
| Responsibility Context Pack | The approved context sources an agent may retrieve and use for a specific responsibility. |
| Responsibility Manifest | A structured record defining the outcome, owner, tasks, context, evidence, approvals, constraints, versions, and lifecycle state for a responsibility. |
| SOD | Segregation of duties, a control pattern that prevents conflicting duties from being performed by the same actor without appropriate controls. |

---

## Appendix B: Source Notes Checked

These sources were checked to ground the v2.1 competitive, regulatory, identity, and investor framing. Vendor pages are treated as positioning references, not independent validation of product capability. Market-size sources are directional estimates and should be rechecked before investor publication.

### B.1 Internal draft source

1. Pedigree Responsibility Layer Whitepaper v1.1 Working Draft, May 27, 2026.
2. Pedigree Responsibility Layer Whitepaper v2.0 Revised Draft, May 27, 2026.

### B.2 Regulatory and control sources

3. NIST, AI Risk Management Framework, AI RMF 1.0 and related resources.
4. ISO, ISO/IEC 42001:2023 Artificial Intelligence Management System.
5. European Commission, AI Act overview and implementation materials.
6. AICPA, SOC 2 and Trust Services Criteria materials.
7. SEC and related public materials on Sarbanes-Oxley Section 404 and internal control over financial reporting.
8. eCFR, HIPAA Security Rule, 45 CFR 164.312 Technical Safeguards.
9. eCFR, FTC Safeguards Rule, 16 CFR Part 314.
10. PCI Security Standards Council, PCI DSS v4.0.1 materials.

### B.3 Competitive positioning sources

11. Credal public materials on enterprise agent control, agent governance, and action-level policy.
12. OneTrust public materials on AI governance, assessments, compliance workflows, and AI lifecycle oversight.
13. Saviynt public materials on non-human identity and AI agent identity security.
14. SailPoint public materials on AI agent management, non-human identity, and identity security.
15. Public positioning pages for Knostic, Lasso Security, Prompt Security, Harmonic Security, Cyera, Varonis, Drata, and Astrix.

### B.4 Market sizing sources

16. Grand View Research public summary for AI governance market estimates.
17. MarketsandMarkets public summary for non-human identity access management market estimates.
18. Research and Markets public summary for identity governance and administration market estimates.

## Appendix C: v2.1 Change Log

| Change | Why it was made |
|---|---|
| Promoted Responsibility Context Packs in the executive summary and Section 13 | RCPs are one of the clearest competitive wedges. |
| Expanded Credal, OneTrust, and Saviynt/SailPoint competitive answers | These are the most likely buyer comparisons in CISO conversations. |
| Added HIPAA, GLBA, and PCI-DSS rows | Healthcare, financial services, and payment environments need explicit mapping. |
| Rewrote CISO, IAM, and Compliance pitches | Threat-consequence-solution-proof is easier to repeat than a feature list. |
| Added integrity fields to manifest examples | The schema now reflects the evidence hashing claims. |
| Clarified credential brokerage architecture | Default posture is customer-IdP-issued credentials with Pedigree policy metadata. |
| Added design partner recruitment and success criteria | The GTM motion now explains how early pipeline and proof points are generated. |
| Expanded the investor case | The thesis now includes market timing, wedge, incumbent dynamics, team advantages, and wedge-to-platform path. |
| Relabeled references as source notes checked | Avoids implying vendor pages are independent analyst research. |
