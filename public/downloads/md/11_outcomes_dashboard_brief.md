# Outcomes Dashboard Brief

## Purpose

The Outcomes section tracks KPI movement at the responsibility level.

KPIs should not primarily live on agents.

The model is:

```text
Human owns responsibilities.
Responsibilities own KPIs.
Agents contribute to KPIs.
Evidence proves the contribution.
```

## Why this matters

The CFO and COO do not only care that agents exist.

They care whether business outcomes are improving safely.

Pedigree should show KPI improvement with governance status side by side.

## Top-level nav

Add:

```text
Outcomes
```

to the main app navigation.

## Outcomes Dashboard

Top cards:

- Responsibility Outcomes Tracked
- Agent-Influenced Outcomes
- Estimated Hours Saved
- Cycle Time Reduced
- Governance Exceptions
- Evidence Coverage

Main sections:

- Top Improving Responsibilities
- Responsibilities with Governance Risk
- Agent Contribution by Department
- KPI Movement by Responsibility
- Human-Owned Outcomes Needing Review

## Responsibility Outcome Detail

Example:

```text
Invoice Exception Review
Owner: Robert Kim
Department: Finance
Agent Support: 2 agents
```

Tabs:

- Overview
- KPIs
- Agent Contribution
- Evidence
- History
- Settings

KPI cards:

- Cycle Time
- Manual Review Hours
- Packet Completeness
- SOD Exceptions
- Approval Compliance
- Evidence Coverage

## Agent Contribution View

Columns:

- agent
- delegated task
- activity volume
- KPI influenced
- estimated impact
- evidence confidence
- risk status

## Confidence labels

Every KPI impact should have a confidence label:

- High confidence
- Medium confidence
- Low confidence
- Estimated
- Needs baseline

Example:

```text
Manual review hours saved: 7 hrs/week
Confidence: Medium
Source: user estimate + agent activity logs
```

## Outcome setup

When confirming a responsibility, Pedigree should ask:

> How should success be measured for this responsibility?

Suggested KPIs should be recommended based on responsibility type.

Example for Invoice Exception Review:

- cycle time
- manual review hours
- packet completeness
- rework rate
- late-payment risk
- SOD exceptions

## Governance overlay

KPI improvement should never be shown without governance status.

Example:

```text
Invoice Exception Review
Cycle time improved 50%
Evidence coverage: 96%
SOD status: Clear
Human approval compliance: 100%
Risk: Low
```

Counterexample:

```text
Candidate screening speed improved 80%
Governance status: Red
Reason: AI used outside HR-approved responsibility
```

## Key product principle

Pedigree should not just prove productivity. It should prove governed productivity.
