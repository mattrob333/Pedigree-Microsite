# Pedigree Investor Microsite and Document Package

This package contains the investor-facing, buyer-facing, internal, product, technical, and microsite copy for Pedigree.

Pedigree's central message:

> Pedigree is the Responsibility Layer for AI Agent Governance.

The technical whitepaper is included as the source of truth, but the rest of the package translates that technical depth into clearer stories for investors, buyers, builders, and internal stakeholders.

## Recommended usage

1. Put this folder into a GitHub repository.
2. Add dashboard images to `07_assets/screens`.
3. Give Codex the `CODEX_MASTER_PROMPT.md` file.
4. Ask Codex to build the microsite using the files in `05_microsite`.
5. Ask Codex to generate PDFs from Markdown and expose both PDF downloads and Markdown copy buttons on the site.
6. Password gate the microsite before sharing externally.

## Audience paths

- Investor: read `00_start_here`, then `01_investor`.
- Buyer / CISO: read `04_gtm/17_ciso_sales_narrative.md`.
- Product / design: read `02_product`.
- Technical diligence: read `03_technical`.
- Microsite builder: read `05_microsite`.
- Image generation: read `06_visuals/23_visual_asset_generation_plan.md`.

## Confidentiality note

This package includes strategic positioning and product architecture. Treat it as confidential. Use a real password/authentication layer before deploying the microsite.
