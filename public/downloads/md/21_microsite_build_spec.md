# Microsite Build Specification

## Objective

Build a private, password-gated investor microsite for Pedigree that explains the company, product, market, GTM, and technical depth in a clean, clickable, investor-friendly way.

The site should not feel like a raw documentation folder. It should feel like a polished private investor data room and product narrative.

## Recommended stack

- Next.js
- TypeScript
- Tailwind CSS
- shadcn/ui
- MDX or Markdown rendering
- Lucide icons
- Framer Motion optional
- React copy-to-clipboard
- PDF generation script

## Routes

### `/access`

Password entry page.

Fields:
- password input
- submit button
- confidentiality note

Copy:

> This private Pedigree investor microsite contains confidential product, market, and strategy materials. Enter the access password to continue.

### `/`

Homepage / Start Here.

Sections:
1. Hero
2. Problem
3. Core insight
4. Human -> Responsibility -> Agent diagram
5. Discover / Govern / Enforce tabs
6. AI Responsibility Mapping Workshop
7. Product screen preview
8. Competitive difference
9. Download CTA

### `/investor`

Investor narrative.

Sections:
1. Investment thesis
2. Why now
3. Product sequence
4. Initial wedge
5. Market opportunity
6. Moats
7. Ask and milestones

### `/product`

Product story.

Sections:
1. Product surfaces
2. Admin Console
3. Worker Workspace
4. Agent Request Copilot
5. Agent Manifest Studio
6. Outcomes Dashboard
7. Audit Packet Explorer

### `/technical`

Technical diligence.

Sections:
1. Responsibility Layer
2. Manifest schemas
3. Effective Agent Authority
4. Responsibility Context Packs
5. Runtime enforcement roadmap
6. Evidence integrity
7. Whitepaper download

### `/gtm`

GTM and design partners.

Sections:
1. CISO buyer
2. AI Responsibility Mapping Workshop
3. Four-week structure
4. Discovery questions
5. Design partner recruitment
6. Pricing hypothesis
7. Conversion path

### `/screens`

Visual gallery.

Categories:
- Admin Console
- Responsibility Discovery
- Worker Workspace
- Agent Manifest Studio
- Outcomes
- Audit and Evidence

Each screen card:
- image
- title
- description
- audience
- what it proves

### `/downloads`

Document library.

Groups:
- Start Here
- Investor
- Product
- Technical
- GTM
- Visuals

Each document card:
- title
- audience
- description
- PDF download
- Markdown download
- Copy Markdown button

### `/faq`

Common questions.

## Password gating

Preferred implementation:

1. Use environment variable `PEDIGREE_SITE_PASSWORD`.
2. User submits password to `/api/auth`.
3. Server validates password.
4. Server sets signed HTTP-only cookie.
5. Middleware protects all routes except `/access` and static assets.
6. Add logout button.

If deploying on a platform with native password protection, add native platform setup in README as an additional layer.

Do not hardcode the password in client code.

## Content loading

Use a document manifest file generated from `08_download_manifest/documents_manifest.json`.

Each document should have:

```json
{
  "id": "investor_memo",
  "title": "Investor Memo",
  "audience": "Investors",
  "category": "Investor",
  "markdownPath": "/downloads/md/02_investor_memo.md",
  "pdfPath": "/downloads/pdf/02_investor_memo.pdf",
  "summary": "Readable investor narrative for Pedigree."
}
```

## PDF generation

Add a script:

```bash
npm run generate:pdf
```

Options:
- md-to-pdf
- pandoc
- Playwright print route

Generated files:
- `/public/downloads/pdf/*.pdf`
- `/public/downloads/md/*.md`

## Design system

Colors:
- Navy: `#07152C`
- Deep navy: `#030B1D`
- Purple: `#4F35E8`
- Purple dark: `#3723C8`
- Purple soft: `#EEF0FF`
- Green: `#22C55E`
- Orange: `#F59E0B`
- Red: `#EF4444`
- Slate text: `#0F172A`
- Muted text: `#64748B`
- Border: `#E2E8F0`
- Page background: `#F8FAFF`

Typography:
- Use Inter or similar.
- Large hero headline, clear section headings, readable body.

UI components:
- Card
- Tabs
- Accordion
- Badge
- Button
- Download button
- Copy button
- Timeline
- Comparison table
- Screenshot gallery
- Password gate
- Audience selector
- Document card
- Callout box

## Homepage layout

### Hero

Left:
- headline
- subheadline
- bullets
- CTAs

Right:
- diagram or product dashboard screenshot

### Problem

Use five cards:
- ownership unclear
- context uncontrolled
- evidence scattered
- platforms siloed
- agents multiplying

### Core insight

Use simple diagram:

```text
Job -> Responsibility -> Task -> Agent
```

Add:
> A job is too broad. A task is too narrow. A responsibility is the right unit.

### Product sequence

Tabs for Discover, Govern, Enforce.

### Workshop

Show four-week timeline.

### Product preview

Screenshot gallery with 4 to 6 cards.

### Competitive

Use native object comparison.

### CTA

Download investor overview or enter document library.

## Accessibility

- Use semantic headings.
- Ensure contrast.
- Add alt text for every image.
- Buttons should be keyboard accessible.
- Do not rely only on color for status.

## Confidentiality

Footer copy:

> Confidential materials. Do not forward without permission from Tier 4 Intelligence.

## Deployment README

Add `README_DEPLOYMENT.md` with:

- environment variables
- password setup
- PDF generation
- adding images
- updating docs
- deployment target
- security note
