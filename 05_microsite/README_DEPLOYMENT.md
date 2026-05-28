# Deployment README

## Environment variables

Set:

```bash
PEDIGREE_SITE_PASSWORD=your-private-password
```

Do not commit real passwords.

## Local development

```bash
npm install
npm run dev
```

## Generate PDFs

```bash
npm run generate:pdf
```

Codex should create this script.

## Add images

Put generated dashboard screenshots in:

```text
/public/images/screens
```

Use the names from `06_visuals/23_visual_asset_generation_plan.md`.

## Confidentiality

This is a private investor microsite. Use real password protection before deploying.

Recommended deployment options:
- Vercel with middleware and env password
- Vercel Password Protection if available
- Netlify with password protection or Basic Auth
- Cloudflare Access in front of site
