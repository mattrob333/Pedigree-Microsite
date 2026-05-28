# Technical Architecture Appendix

## Purpose

This appendix translates the Responsibility Layer into a technical architecture for builders and technical diligence.

## Architecture principles

1. Human accountability is the root.
2. Responsibility is the governance boundary.
3. Agents inherit only delegated task scope.
4. AI can propose, but humans confirm.
5. The current manifest is a projection. Events are the source of truth.
6. Evidence should be generated as work happens.
7. Runtime enforcement should mature over time.

## Core services

### Org ingestion service

Inputs:
- HRIS
- CSV
- Workday
- SAP SuccessFactors
- Oracle HCM
- Rippling

Outputs:
- humans
- departments
- manager relationships
- employment status
- roles
- locations

### Responsibility discovery service

Inputs:
- transcripts
- job descriptions
- SOPs
- policies
- OKRs
- manager feedback

Outputs:
- responsibility candidates
- ownership conflicts
- delegatable tasks
- non-delegatable tasks
- confidence scores
- agent opportunities

### Manifest service

Manages:
- Human Manifest
- Responsibility Manifest
- Agent Manifest
- Audit Manifest
- lifecycle state
- versions
- diffs
- hashes

### Policy engine

Evaluates:
- human authority ceiling
- responsibility scope
- delegated task scope
- tool policy
- data policy
- SOD constraints
- approval state
- runtime risk state

### Context pack service

Manages:
- approved sources
- restricted sources
- retrieval rules
- source citations
- context hashes
- evidence requirements

### Agent registry service

Manages:
- discovered agents
- requested agents
- approved agents
- runtime platform
- owner
- responsibility
- scope status

### Evidence service

Captures:
- approvals
- policy decisions
- tool requests
- prompt context hashes
- output hashes
- audit events
- export receipts

## Event-sourced manifest architecture

Events:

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

Current manifests are projections from events.

This lets Pedigree answer time-specific audit questions:

> What was the approved scope when this agent acted?

## Effective Agent Authority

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

## Integrity fields

Recommended hash fields:

- manifest_hash
- previous_manifest_hash
- prompt_context_hash
- agent_output_hash
- tool_request_hash
- tool_response_hash
- audit_event_hash
- hash_chain_anchor_id

## Runtime enforcement maturity

### Stage 1: Audit-only

Pedigree consumes logs and detects violations after the fact.

### Stage 2: SDK-based

Developers wrap agent actions with Pedigree policy checks.

### Stage 3: Gateway/proxy-based

Tool calls flow through a policy gateway.

### Stage 4: Credential brokerage

Scoped credentials are issued only when responsibility, task, policy, approval, and runtime risk permit them.

## Preferred credential architecture

Pedigree should not be the customer's primary identity provider.

Preferred model:

1. Agent requests action.
2. Pedigree evaluates effective authority.
3. Pedigree returns signed authorization decision or policy metadata.
4. Customer IdP / IGA / NHI platform issues scoped credential.
5. Tool validates credential.
6. Pedigree records evidence.

## Security posture

Start read-only where possible.

Use:
- tenant isolation
- least privilege integrations
- encrypted secrets
- customer-controlled keys where feasible
- audit logging
- evidence export to customer-owned systems
- role-based access controls

## Open technical questions

- Which graph database or relational model is best for v1?
- Which integrations are required for design partners?
- How much evidence should Pedigree store vs. point to?
- Which runtime should be supported first?
- Which credential broker integration is most practical?
