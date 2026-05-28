# Product Vision

## Product mission

Pedigree helps enterprises govern AI agents by mapping them to the human-owned responsibilities they perform.

## Product surfaces

Pedigree should have four major product surfaces.

### 1. Admin Console

For CISOs, CIOs, IAM leaders, compliance, and admins.

Purpose:
- govern the company-wide AI workforce
- manage policies
- approve agents
- monitor risk
- export evidence

### 2. Worker Workspace

For employees and managers.

Purpose:
- see my responsibilities
- see my delegatable tasks
- request scoped agents
- view my agents
- track outcomes
- provide evidence

### 3. Agent Manifest Studio

For prompt engineers, admins, and advanced users.

Purpose:
- inspect and compile agent manifests
- review system prompts, skills, tools, MCP connections, SOD, evidence, and runtime instructions
- export runtime-specific bundles

### 4. Outcomes

For executives, managers, and finance.

Purpose:
- track responsibility-level KPIs
- show agent contribution
- measure ROI
- show governance status alongside productivity

## Core product objects

### Human Manifest

Defines the human as the accountability anchor:
- identity
- role
- department
- manager
- authority ceiling
- responsibility references
- agents owned
- lifecycle status

### Responsibility Manifest

Defines the owned outcome:
- owner
- outcome
- delegatable tasks
- non-delegatable tasks
- context pack
- approvals
- evidence
- SOD constraints
- KPIs

### Agent Manifest

Defines the delegated AI worker:
- owner
- responsibility
- delegated tasks
- allowed tools
- blocked actions
- model/runtime
- system prompt
- skills
- MCP connections
- evidence requirements
- runtime export bundle

### Audit Manifest

Defines the evidence chain:
- manifest versions
- approvals
- policy decisions
- tool calls
- output hashes
- evidence references
- review history

### Responsibility Context Pack

Defines what the agent is allowed to know for a responsibility:
- approved sources
- restricted sources
- retrieval rules
- context hashes
- evidence requirements

## User flows

### Flow 1: Enterprise setup

```text
Connect org data
-> Confirm manager relationships
-> Run responsibility discovery
-> Review responsibility candidates
-> Generate responsibility manifests
```

### Flow 2: Worker agent request

```text
Worker opens My Responsibilities
-> selects delegatable task
-> describes desired agent
-> Copilot scopes the request
-> Pedigree checks responsibility, SOD, tools, data, approval
-> manifest draft generated
-> approval routed
```

### Flow 3: Manifest compilation

```text
Human Manifest
+ Responsibility Manifest
+ Delegated Tasks
+ Tools and MCP
+ SOD rules
+ Evidence rules
+ Runtime adapter
= Agent Manifest Bundle
```

### Flow 4: Audit export

```text
Select agent or responsibility
-> choose time period
-> include manifests, approvals, evidence, hashes
-> export audit packet
```

## Product rule

No agent is created under a human alone.

Every agent must be created under a confirmed human-owned responsibility.

## Product voice

Pedigree should feel:
- serious enough for CISOs
- usable enough for workers
- transparent enough for auditors
- powerful enough for prompt engineers
- clear enough for investors
