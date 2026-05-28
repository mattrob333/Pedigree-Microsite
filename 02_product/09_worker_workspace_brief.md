# Worker Workspace Brief

## Purpose

The Worker Workspace is the employee-facing side of Pedigree.

The Admin Console governs the enterprise. The Worker Workspace helps each human understand their responsibilities, request scoped AI agents, use approved agents, and track outcome contribution.

## Why it matters

If only admins use Pedigree, it is a governance tool.

If workers use Pedigree, it becomes the front door for requesting and managing AI agents across the enterprise.

## Worker nav

Recommended sidebar:

```text
Home
My Profile
My Responsibilities
My Tasks
My Agents
Request Agent
Copilot
Approvals
Evidence
Outcomes
```

## Worker home

The home screen should answer:

- What do I own?
- What can AI help me with?
- Which agents do I have?
- Which requests are pending?
- What approvals do I owe?
- What outcomes are improving?

Example copy:

> Welcome back, Robert. You have 4 confirmed responsibilities, 9 delegatable tasks, 2 active agents, and 1 agent request pending approval.

## My Responsibilities

Each responsibility card should show:

- responsibility name
- owned outcome
- delegatable tasks
- non-delegatable tasks
- active agents
- pending requests
- evidence required
- KPI status

Example:

```text
Invoice Exception Review

Owned outcome:
Ensure invoice exceptions are reviewed accurately and routed before payment.

Delegatable:
- Draft exception summaries
- Gather evidence
- Route approval packets

Not delegatable:
- Approve invoices
- Release payment
- Modify vendor bank details
```

## My Tasks

The task list should show:

- task name
- responsibility
- delegation status
- risk tier
- agent support
- approval required

Statuses:
- Delegatable
- Already supported by agent
- Needs approval
- Not delegatable
- Blocked by SOD

## Request Agent

The worker can request an agent from:

- a responsibility
- a delegatable task
- natural language
- a template
- an existing agent clone

## Request Agent Copilot

This is the flagship worker feature.

The worker says:

> I want an agent that summarizes invoice exceptions every morning, checks the PO, drafts a packet, and sends it to my manager for review.

Pedigree responds:

> I can create this under your confirmed responsibility: Invoice Exception Review.

Allowed:
- Read invoice records
- Read purchase orders
- Draft exception summaries
- Route approval packets

Blocked:
- Approve invoices
- Release payment
- Modify vendor bank details

Approval required:
- Finance manager approval before activation

CTA:
- Generate Agent Manifest Draft
- Submit for Approval

## My Agents

Each agent card should show:

- agent name
- responsibility served
- runtime
- status
- last activity
- SOD status
- approval state
- KPI contribution
- open manifest
- request change

## Worker cannot

Workers should not be allowed to:

- approve their own high-risk agent
- bypass SOD rules
- edit locked governance sections
- grant new tool permissions
- change their authority ceiling
- change responsibility ownership unilaterally
- export company-wide audit packets

## Worker can

Workers should be allowed to:

- view their profile
- view their responsibilities
- view delegatable tasks
- request agents
- view approved manifests for their agents
- submit clarifications
- provide evidence
- request changes
- track outcomes

## Product rule

Workers request agents.  
Pedigree scopes agents.  
Managers approve responsibility fit.  
Admins approve policy and tool access.  
CISOs approve high-risk capabilities.
