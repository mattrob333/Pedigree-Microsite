# Codex Master Prompt

You are building a private investor microsite and document library for Pedigree.

## Product context

Pedigree is the Responsibility Layer for AI Agent Governance.

It helps enterprises map which human-owned responsibilities are being delegated to AI agents, govern those delegations with manifests and evidence, and eventually enforce agent scope at runtime.

The product is sequenced as:

1. Pedigree Discover: AI Responsibility Mapping Workshop and responsibility graph discovery.
2. Pedigree Govern: Human, Responsibility, Agent, and Audit Manifests with approvals, evidence, SOD, and context boundaries.
3. Pedigree Enforce: SDKs, gateways, policy checks, and scoped credential brokerage for runtime authority.

## Your job

Build a polished private microsite using the Markdown content in this repo.

Priorities:

1. Make the story easy to understand for investors.
2. Let technical readers go deeper without overwhelming the homepage.
3. Make the site feel enterprise SaaS, AI governance, CISO-grade, and category-defining.
4. Include downloadable PDF and Markdown versions of every major document.
5. Include "copy Markdown" buttons for each document.
6. Include a password gate.
7. Use the provided visual asset prompts and placeholder image slots.
8. Make the website feel investor-grade, not like a raw documentation site.

## Recommended stack

Use Next.js, TypeScript, Tailwind, and shadcn/ui if available.

If this repository does not already have a Next app, create one.

## Password gate

Implement a simple but respectable password gate.

Preferred:

- Server-side password validation using environment variable `PEDIGREE_SITE_PASSWORD`.
- Store a signed cookie/session after successful entry.
- Redirect unauthenticated users to `/access`.
- Do not hardcode the password in client-side JavaScript.

If the deployment platform supports native password protection, add instructions in `README_DEPLOYMENT.md`.

## Site navigation

Top-level pages:

- `/` Start Here
- `/investor`
- `/product`
- `/technical`
- `/gtm`
- `/screens`
- `/downloads`
- `/faq`

## Visual tone

Use:

- Dark navy and purple brand system
- Clean white cards
- Subtle borders
- Enterprise dashboard feel
- Strong typography
- Diagrams and tabs
- Clear audience-specific paths

## Key message to preserve

Do not turn Pedigree into a generic AI governance tool.

The category is:

> Responsibility-anchored AI Agent Governance.

The simple story is:

> AI agents are doing real work. Work belongs to responsibilities. Responsibilities belong to humans. Pedigree maps, governs, and proves that chain.

## Build outputs

Create:

1. The microsite.
2. A downloadable document library.
3. A JSON manifest of all documents.
4. A screenshots/gallery page.
5. A PDF generation script.
6. A polished README for deployment.

## PDF generation

Add a script that converts Markdown files into PDFs. Recommended options:

- `md-to-pdf`
- `pandoc`
- or a custom Playwright print-to-PDF route

Store generated PDFs under `/public/downloads/pdf`.

Store raw Markdown under `/public/downloads/md`.

## Do not

- Do not bury the pitch under technical language.
- Do not make the homepage a 50-page whitepaper.
- Do not overclaim runtime enforcement as built.
- Do not claim Pedigree replaces IAM, GRC, HRIS, NHI, or AI platforms.
- Do not expose confidential notes in a public route without authentication.
