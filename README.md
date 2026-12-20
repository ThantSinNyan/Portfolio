# Thant Sin Nyan · Data Analyst

[Portfolio](https://thantsinnyan.vercel.app/) · [Professional projects](https://thantsinnyan.vercel.app/#projects) · [Resume](https://thantsinnyan.vercel.app/Thant-Sin-Nyan-Resume.pdf)

This update preserves the original static HTML, CSS, self-hosted Manrope font, project screenshots and GitHub-to-Vercel workflow. All charts run locally in the browser. No API credentials, database, external scripts, account access or email service are required.

## Preview

Use Node.js 22.12 or newer. No npm installation is required to build.

```sh
node --check assets/portfolio.js
node --check assets/examples.js
node scripts/build.mjs
npx serve dist --listen 3000
```

Open [localhost:3000](http://localhost:3000/). Rebuild and refresh after edits. The build checks anchors, accessibility references, image alternatives, the PDF signature, all demo notices, case counts, metadata and sample totals. It copies the public files into `dist/`. No TypeScript project is configured.

## Editing

- `index.html` contains the profile, employment dates, professional and personal case studies, credentials and contact links. The main text and case studies work without JavaScript.
- `style.css` defines the responsive layout, accessible focus states and reduced motion rules.
- `assets/examples.js` holds fictional data for the dashboards. `assets/portfolio.js` handles navigation, chart points, filters, inline email examples and sign-in illustrations. Keep all examples synthetic. Never include internal records, real report emails, credentials or company configuration.
- Keep the reviewed one-page resume at `Thant-Sin-Nyan-Resume.pdf` in the repository root. When replacing it, match the dates, role descriptions, contact links and summary in the site. The view and download links use the same file.
- The [Google Foundations course](https://www.coursera.org/verify/OCUPM6DYW7RJ) is a single completed course. AWS is exam preparation. Add further credentials only with evidence.
- Professional views support direct links at `#executive`, `#sales`, `#follow-up`, `#retention` and `#auth`. The reporting diagram is at `#reporting`. Use Left, Right, Home and End to switch views by keyboard.

## Deploy to the existing Vercel domain

1. Run the checks and build above. Review the site at phone, tablet and desktop widths. Test navigation, charts, email previews, filters, case studies, contact links and the PDF.
2. Push a feature branch to [ThantSinNyan/Portfolio](https://github.com/ThantSinNyan/Portfolio). Check Vercel previews on the commit.
3. Merge the verified change into `main`. The existing Vercel integration publishes it automatically. Keep the current project and domain. The repository configuration uses the Other preset, skips dependency installation, runs `node scripts/build.mjs` and publishes `dist/`.
4. Verify the production page, interactive panels, resume and social preview. The source URL and social metadata use `https://thantsinnyan.vercel.app/`.
