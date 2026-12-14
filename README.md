This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## SEO pages from the sheet

The ~485 category, industry, task, data type, location and solution pages are generated from
`data/seo/Victaman_500_Page_SEO_Master_v2.xlsx` and rendered by six templates in
`components/seo/templates/`.

```bash
python3 -I ../victaman-seo-tools/build_seo_pages.py                    # upsert one JSON file per sheet row into content/pages/
python3 -I ../victaman-seo-tools/build_seo_pages.py --per-type 40   # turn on more rows per template
python3 -I ../victaman-seo-tools/build_seo_pages.py --all           # every row live
python3 -I ../victaman-seo-tools/build_seo_pages.py --prune         # also delete files whose row left the sheet
```

- Re-running is safe: it prints created / updated / unchanged counts and only rewrites changed files.
  Rows missing a required field (URL, page name, SEO title, meta description, H1, sections) are skipped with a warning.
- To update the copy, replace the xlsx (same tabs and columns) and run `python3 -I ../victaman-seo-tools/build_seo_pages.py` from the repo root (the script lives outside this repo). Requires Python 3 (standard library only).
- Which rows are live (routed, in the sitemap, linked from other pages) is set in `data/seo/seed-config.json`
  (`perType`, plus `include` / `exclude` lists of paths). Links to rows that aren't live render as plain text.
- Section order and H2s come from the sheet's "Suggested page sections"; each template maps a section to its layout
  through `sectionKey()` in `lib/seo-pages/index.ts`.
- Every page is pre-rendered at build time with its metadata, canonical URL and FAQPage + BreadcrumbList JSON-LD.
