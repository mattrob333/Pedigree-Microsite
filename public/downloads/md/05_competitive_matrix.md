# Competitive Matrix and Positioning

## Category position

Pedigree is not a generic AI governance tool.

Pedigree is responsibility-anchored AI agent governance.

It starts from the human-owned responsibility and then maps the agent, task, tool, data, approval, and evidence chain.

## Why this matters

Most categories start from their own native object:

| Category | Native object |
|---|---|
| HRIS | Employee |
| IAM / IGA | Identity and entitlement |
| NHI security | Machine identity and credential |
| GRC | Control, policy, risk, evidence |
| Data security | Dataset and exposure |
| AI security | Prompt, output, runtime risk |
| Agent platform | Agent, workflow, orchestration |
| Pedigree | Human-owned responsibility |

## Capability matrix

| Capability | HRIS | IAM / IGA | NHI Security | GRC | AI Platform | AI Security | Pedigree |
|---|---:|---:|---:|---:|---:|---:|---:|
| Employee records | Strong | Weak | Weak | Weak | Weak | Weak | Integrates |
| Identity / entitlement | Weak | Strong | Strong | Medium | Medium | Medium | Integrates |
| Agent registry | Weak | Emerging | Emerging | Weak | Strong in-platform | Medium | Cross-platform |
| Human owner mapping | Medium | Medium | Medium | Medium | Medium | Medium | Strong |
| Responsibility manifest | Weak | Weak | Weak | Weak | Weak | Weak | Strong |
| Delegatable task boundary | Weak | Weak | Weak | Weak | Medium | Weak | Strong |
| Non-delegatable task boundary | Weak | Weak | Weak | Medium | Weak | Medium | Strong |
| Responsibility Context Pack | Weak | Weak | Weak | Weak | Weak | Medium | Strong |
| SOD / aggregate-risk logic | Weak | Medium | Medium | Medium | Weak | Weak | Strong |
| Audit packet | Weak | Medium | Medium | Strong | Weak | Medium | Strong |
| Evidence hashes / manifest history | Weak | Medium | Medium | Medium | Weak | Medium | Strong |
| Runtime enforcement | Weak | Strong for identity | Strong for credentials | Weak | Strong in-platform | Strong for security | Roadmap |
| Cross-platform responsibility graph | Weak | Weak | Weak | Weak | Weak | Weak | Strong |

## Pedigree vs. agent platforms

Agent platforms build and run agents.

Pedigree answers:
- Should this agent exist?
- Which human-owned responsibility does it serve?
- Which task subset can it perform?
- What context is approved?
- What authority is blocked?
- What evidence proves compliance?

## Pedigree vs. IAM / IGA

IAM and IGA manage access.

Pedigree answers why an agent should have delegated authority in the first place.

Best posture:
- integrate with IAM / IGA
- do not replace it
- add responsibility context, task scope, and evidence

## Pedigree vs. NHI security

NHI tools manage machine identities, service accounts, secrets, and credentials.

Pedigree maps agent identities to:
- human accountability
- responsibility boundary
- delegated task scope
- context pack
- approvals
- evidence

## Pedigree vs. GRC

GRC platforms manage controls, policies, risks, assessments, and evidence workflows.

Pedigree generates responsibility-linked evidence for agentic work.

Best posture:
- Pedigree feeds GRC
- GRC remains the compliance workflow
- Pedigree becomes the operational evidence layer for AI delegation

## Pedigree vs. AI security

AI security tools monitor prompts, outputs, data leakage, prompt injection, and runtime risk.

Pedigree defines the responsibility-aware policy that determines whether the agent should have the authority or context in the first place.

## The sharpest competitive sentence

Other tools ask:

> What identity is this? What data is exposed? What policy applies? What agent is running?

Pedigree asks:

> What human-owned responsibility justifies this agent doing the work?
