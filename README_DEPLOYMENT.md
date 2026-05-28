# Pedigree Investor Microsite Deployment

## Overview

This is a private Next.js investor microsite for Pedigree, the Responsibility Layer for AI Agent Governance.

The site includes:

- Password-gated access
- Investor, product, technical, GTM, screens, downloads, and FAQ routes
- Generated product visuals
- Markdown and PDF document downloads
- A generated document manifest at `/downloads/documents.json`

## Environment Variables

Set these before running or deploying:

```bash
PEDIGREE_SITE_PASSWORD=your-private-password
PEDIGREE_SESSION_SECRET=your-long-random-cookie-signing-secret
```

`PEDIGREE_SITE_PASSWORD` is required. `PEDIGREE_SESSION_SECRET` is strongly recommended for signed session cookies.

## Local Run

```bash
npm install
npm run build
npm run start -- -p 3003
```

Then open:

```text
http://localhost:3003/access
```

## Document Generation

The build runs:

```bash
npm run prepare:downloads
```

This copies Markdown files into `public/downloads/md`, generates PDFs into `public/downloads/pdf`, and writes `public/downloads/documents.json`.

You can also run it manually:

```bash
npm run generate:pdf
```

## Visual Asset Generation

The build runs:

```bash
npm run generate:visuals
```

This creates the 16 prompt-based visual assets under `public/images/generated`.

## Deployment Target

Vercel is the easiest target:

1. Connect the GitHub repo.
2. Add the environment variables above.
3. Keep the default build command: `npm run build`.
4. Deploy.

As an additional layer, enable Vercel deployment protection or password protection if available on the account.

## Security Notes

- The password is validated server-side and is not hardcoded in client JavaScript.
- Authenticated sessions use an HTTP-only signed cookie.
- Static files under `/downloads` and `/images` are public assets once the deployment URL is known. For strict data-room security, pair this app with platform-level access protection.
