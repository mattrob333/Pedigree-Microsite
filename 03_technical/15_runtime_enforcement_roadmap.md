# Runtime Enforcement Roadmap

## Purpose

Pedigree should be honest about enforcement maturity.

The product can create value through Discover and Govern before it enforces every runtime action.

## Maturity stages

### Stage 1: Audit-only

Pedigree imports or receives logs, manifests, and configuration.

What it can do:
- detect agents
- map owners
- identify out-of-scope activity after the fact
- generate reports
- route remediation

Strength:
- fastest to ship

Limitation:
- does not block bad actions

### Stage 2: SDK-based policy checks

Developers wrap agent actions with Pedigree checks.

What it can do:
- evaluate tool requests
- block or require approval inside custom agents
- write policy decision evidence

Strength:
- practical for internal custom agents

Limitation:
- only works where SDK is adopted

### Stage 3: Gateway or proxy

Tool calls flow through a policy gateway.

What it can do:
- evaluate requests before execution
- enforce scopes
- capture evidence
- prevent high-risk calls

Strength:
- stronger control

Limitation:
- adds integration and runtime dependency

### Stage 4: Scoped credential brokerage

Scoped credentials are issued only when the manifest, responsibility, task, policy, approval, and runtime risk permit the action.

Preferred model:
- Pedigree makes authorization decision
- customer IdP / IGA / NHI platform issues scoped credential
- downstream tool validates credential
- Pedigree records evidence

Strength:
- best alignment with enterprise identity architecture

Limitation:
- requires deeper integrations

## What not to claim early

Do not claim:
- universal runtime control
- universal agent discovery
- full enforcement across all AI tools
- replacement of IAM, IGA, NHI, or GRC

## What to claim early

Pedigree can credibly claim:
- responsibility discovery
- manifest governance
- approval workflows
- audit evidence
- SOD risk mapping
- runtime enforcement roadmap

## Investor-friendly explanation

Pedigree does not need to enforce every action on day one to be valuable.

The first value is knowing:
- which responsibilities exist
- which are being delegated
- which agents support them
- where risk exists
- what evidence is missing

The enforcement layer is the expansion path.
