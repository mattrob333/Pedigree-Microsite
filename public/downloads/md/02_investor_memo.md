# Investor Memo

## Thesis

Pedigree is building the Responsibility Layer for AI Agent Governance.

Enterprise AI is moving from chat to action. AI agents can use tools, retrieve context, update records, route approvals, draft decisions, and coordinate workflows. As agents become part of daily operations, the enterprise needs a new governance layer that connects agent activity back to human accountability.

Pedigree's core insight is that AI does not replace jobs first. It absorbs responsibilities.

A job is broad. A task is narrow. A responsibility is the durable business outcome owned by a human and accountable to the enterprise. That makes responsibility the right unit for governing AI delegation.

Pedigree maps:

```text
Human -> Responsibility -> Task -> Agent -> Tool -> Data -> Approval -> Evidence
```

## The problem

The enterprise stack was not designed for delegated AI work.

HRIS systems can show who works at the company. IAM and IGA systems can show which identities and entitlements exist. GRC systems can track controls and evidence. AI platforms can log activity inside their own environments. Data security tools can classify and monitor sensitive data.

But these systems do not fully answer the question created by agentic AI:

> Which human-owned business responsibility is this AI agent performing, and is it allowed to perform it?

That question matters because agents can now touch customer records, employee workflows, financial processes, production systems, regulated data, and external communications.

## Why now

Three trends are converging.

### 1. AI agents are entering workflows

Enterprise AI is moving from drafting assistance to tool-using agents that can act across systems.

### 2. Non-human identity is becoming strategic

Agents, service accounts, APIs, workloads, and automations are creating new identity and access problems. Identity teams can govern credentials, but they still need business context for why an agent should have authority.

### 3. AI governance is becoming operational

Governance is no longer only model documentation. It now requires responsibility mapping, approval chains, tool access, context boundaries, evidence integrity, and runtime authority decisions.

## The missing object

Most systems start from their native object.

| System | Native object |
|---|---|
| Workday | Employee |
| Okta / Entra / SailPoint / Saviynt | Identity and entitlement |
| OneTrust / Drata / GRC | Control, policy, risk, evidence |
| AI platform | Agent, prompt, workflow |
| Data security | Dataset and exposure |
| Pedigree | Human-owned responsibility |

Pedigree's opportunity is to own the missing object: the human-owned responsibility delegated to an AI agent.

## Product

Pedigree has three product layers.

### Pedigree Discover

The immediate wedge.

Pedigree runs AI Responsibility Mapping Workshops to help enterprises map:

- human-owned responsibilities
- delegatable tasks
- non-delegatable tasks
- agent opportunities
- SOD and aggregate-risk issues
- ownership gaps
- evidence gaps
- governance roadmap

This can be sold before full runtime enforcement exists.

### Pedigree Govern

The SaaS platform.

Pedigree maintains:

- Human Manifests
- Responsibility Manifests
- Agent Manifests
- Audit Manifests
- Responsibility Context Packs
- approval workflows
- SOD checks
- evidence exports
- lifecycle state

This creates a recurring system for governing AI delegation.

### Pedigree Enforce

The enterprise expansion path.

Pedigree eventually enforces agent authority through:

- SDK-based policy checks
- gateway/proxy patterns
- runtime decision APIs
- scoped credential brokerage
- customer IdP and IGA integrations
- revocation and kill switch workflows

## Why the wedge is practical

Many startups try to sell full enforcement before the buyer understands the scope of the problem.

Pedigree starts earlier.

The first question is not, "Can we block every AI action?"

The first question is:

> Do you know which responsibilities your company is already delegating to AI?

Most enterprises cannot answer that cleanly.

That makes the workshop valuable immediately. It also creates structured data that feeds the platform.

## Responsibility Context Packs

One of Pedigree's most differentiated ideas is the Responsibility Context Pack.

Most AI governance tools ask:

- What can the agent access?
- What can the agent do?
- What did the agent output?

Pedigree also asks:

> What is the agent allowed to know for this specific responsibility?

A Responsibility Context Pack defines:

- approved sources
- restricted sources
- retrieval rules
- context hashes
- evidence requirements
- human review rules

This creates a new control surface for enterprise AI: responsibility-scoped context.

## Buyer

The first buyer is likely the CISO.

The CISO faces board pressure, security risk, and accountability questions around agentic AI. Other stakeholders are critical, but the CISO is the most natural first owner of the risk.

Stakeholders include:

- CIO / Chief AI Officer
- IAM / IGA leader
- Compliance
- Internal Audit
- Legal / Privacy
- Department executives

## Competitive position

Pedigree should not fight incumbents head-on.

It should integrate with them.

- HRIS provides people data.
- IAM / IGA provides identity and access data.
- NHI platforms provide machine identity posture.
- GRC systems manage control workflows.
- AI platforms run agents.
- Data security tools classify and protect data.

Pedigree connects those systems around human-owned responsibility.

## Market

Pedigree sits at the intersection of:

- AI governance
- Non-human identity
- Identity governance and administration
- GRC and audit evidence
- Agentic AI operations
- Enterprise automation

The investable market is not the full sum of those categories. The investable market is their overlap: enterprises that need governance for AI agents acting through non-human identities inside regulated or high-risk workflows.

## Moats

Pedigree can build defensibility through:

1. Responsibility graph
2. Responsibility Context Packs
3. Manifest event history
4. Evidence integrity and hashes
5. Governance ontology
6. SOD and aggregate-risk libraries
7. Design partner workflow data
8. Integrations with HRIS, IAM, GRC, AI platforms, and NHI tools
9. Future runtime enforcement and credential brokerage

## Go-to-market

Initial offer:

**AI Responsibility Mapping Workshop**

A four-week engagement that produces:

- responsibility graph
- agent opportunity map
- SOD risk report
- audit-readiness gap report
- governance roadmap

The workshop can lead to Pedigree Govern as the recurring SaaS platform.

## Why this can become big

If AI agents become part of standard enterprise operations, every company will need to govern:

- agent ownership
- delegated responsibilities
- task boundaries
- context access
- tool authority
- approval chains
- evidence
- runtime exceptions

That is not a feature inside one platform. It is a cross-platform accountability layer.

Pedigree is designed to become that layer.

## The simplest version

AI agents are doing work.  
Work belongs to responsibilities.  
Responsibilities belong to humans.  
Pedigree maps, governs, and proves that chain.
