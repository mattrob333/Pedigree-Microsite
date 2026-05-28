# Microsite Build Prompt for Codex

Build the private Pedigree investor microsite described in this repository.

## Required behavior

1. Create a Next.js app if one does not exist.
2. Use TypeScript and Tailwind.
3. Implement password protection using `PEDIGREE_SITE_PASSWORD`.
4. Create the routes:
   - `/access`
   - `/`
   - `/investor`
   - `/product`
   - `/technical`
   - `/gtm`
   - `/screens`
   - `/downloads`
   - `/faq`
5. Load copy from `05_microsite/20_investor_microsite_content.md`.
6. Create a document download library using all Markdown files in this package.
7. Add PDF generation script and document manifest.
8. Add image placeholders using the screen names in `06_visuals/23_visual_asset_generation_plan.md`.
9. Add "copy markdown" button for every document.
10. Make the site polished, simple, and investor-friendly.

## Key design direction

The homepage should not feel technical first. It should feel like a big opportunity with strong technical depth available behind tabs.

Use the main story:

> AI agents are doing work. Work belongs to responsibilities. Responsibilities belong to humans. Pedigree maps, governs, and proves that chain.

## Important product language

Use:
- Responsibility Layer
- AI Agent Governance
- AI Responsibility Mapping Workshop
- Pedigree Discover
- Pedigree Govern
- Pedigree Enforce
- Responsibility Context Packs
- Human Manifest
- Responsibility Manifest
- Agent Manifest
- Audit Manifest

Avoid:
- generic AI dashboard
- generic productivity tool
- universal enforcement claims
- replacing IAM or GRC

## Deliverables

- working app
- PDF generation script
- document manifest
- password gate
- polished README
- screenshot gallery
- downloads page
