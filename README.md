# Thant Sin Nyan — developer portfolio

A responsive portfolio for software development, data systems, and AI automation. Built with Next.js App Router, React, TypeScript, Tailwind CSS, and Lucide icons. The site exports static HTML; it needs no backend, database, accounts, or API keys.

Production URL: [thantsinnyan.vercel.app](https://thantsinnyan.vercel.app/)

## Develop and preview

Use Node.js 22 or newer and npm. The lockfile pins the installed dependencies.

```sh
npm ci
npm run dev
```

Open the local address printed by Next.js, normally `http://localhost:3000`.

```sh
npm run lint
npm run typecheck
npm run build
npm run check:site
npm start
```

`npm start` serves the exported `out/` directory after a build. The export check verifies all four content routes, the 404 page, internal links and asset paths, section anchors, metadata, current contact information, and exclusion of working files. Browser testing should also cover the mobile menu, email copy, keyboard focus, image loading, and layouts at 375px, 768px, and 1440px.

## Edit content

All professional information, social links, skills, experience, education, and project narratives live in `src/data/portfolio.ts`.

- `src/app/page.tsx`: homepage and Person structured data.
- `src/app/projects/[slug]/page.tsx`: statically generated case studies.
- `src/components/sections/`: homepage sections and original SVG hero illustration.
- `src/components/projects/`: project cards and screenshot/diagram treatments.
- `src/components/navigation/`: responsive menu and active section state.
- `src/app/globals.css`: shared design tokens, components, responsive layouts, and reduced-motion rules.
- `public/images/projects/`: authentic project imagery.
- `public/icon.svg`: original TSN monogram and favicon.

Routes:

- `/`
- `/projects/splitsafe/`
- `/projects/ai-reporting/`
- `/projects/traco-eco/`
- `/sitemap.xml`
- `/robots.txt`

To add a project, add a typed entry to `projects` and add its visual treatment. Project pages and sitemap entries are generated from this data. Update the fixed export-check route list when adding/removing a project.

## Add a CV

Place a real, reviewed PDF at `public/resume/Thant_Sin_Nyan_CV.pdf`, then change `profile.resume` from `null` to `/resume/Thant_Sin_Nyan_CV.pdf` in `src/data/portfolio.ts`. The download control remains hidden while the value is null. Update the resume assertion in `scripts/check-site.mjs` when enabling it.

No CV was supplied for this release. The site also avoids claiming a completed Google Professional Certificate: no certificate document was available to verify completion or issue dates. Add only verified credentials and real evidence links.

## Images and brand assets

The SplitSafe screenshot was captured from its actual public landing page on 10 October 2026. Its displayed trip balances are examples shown by that application, not customer activity or portfolio performance metrics. The reporting and Traco Eco visuals are original, labeled concept/contribution diagrams.

`scripts/generate-brand-assets.mjs` converts the retained screenshot to WebP and generates PNG icons and a 1200×630 social-sharing image from original SVG artwork:

```sh
node scripts/generate-brand-assets.mjs
```

Generated assets are committed, so deployment does not depend on screenshot capture or image generation. The three font families are self-hosted by `next/font` after build-time download: Geist, Geist Mono, and Space Grotesk.

## Existing GitHub and Vercel deployment

The original `ThantSinNyan/Portfolio` history is preserved. The old standalone HTML file is archived at `docs/archive/portfolio-before-rebuild.html`; it is not part of the deployed Next.js export.

`vercel.json` specifies Next.js, `npm ci`, `npm run build`, and the `out` output directory, overriding the previous static-HTML setup. Keep the existing Vercel project's Git integration, production branch, and `thantsinnyan.vercel.app` domain. No environment variables are needed.

1. Push a feature branch to the existing repository for Vercel's connected preview deployment.
2. Review the preview and checks.
3. Merge or fast-forward the verified change to the existing production branch, `main`.
4. Confirm the deployment succeeds and the production domain serves the new site.

If deploying manually, first sign in to the Vercel account that owns the existing portfolio project, link **that existing project**, and run `vercel --prod`. Do not create a duplicate project or reassign the domain. The CLI account available during initial setup belonged to `zeron-s-projects`, while this repository's existing deployment records referenced `thant-sin-nyans-projects`; the existing Git integration is the preferred deployment path.

The canonical URL, sitemap, Open Graph metadata, and structured data use `profile.url`. Update that central value and regenerate the social-sharing graphic if the public domain changes.

## Content boundaries

See `docs/content-verification.md` for repository evidence and editorial decisions.

- SplitSafe is a hackathon application. Its dUSDC demonstration is testnet-only, with no real financial value. External AXL routing is optional and configuration-dependent.
- The reporting project uses the supplied internship description and a sanitized conceptual workflow. It exposes no internal records, recipients, credentials, or company configuration.
- Traco Eco is the supplied 2024 four-person university project. No unverified framework, public demo, or source link is invented.
- InnerCode is omitted until individual contribution scope and a presentable demo are confirmed.
- The site lists Burmese as native, English as professional working proficiency, and Thai as beginner/currently learning.

Research clones, browser QA files, local environment files, dependency folders, and Vercel state are ignored by Git. Only `out/` is deployed.
