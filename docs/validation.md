# Release verification — 10 October 2026

## Automated checks

- ESLint: passed, including Next.js and JSX accessibility rules.
- TypeScript: passed with generated App Router types.
- Production build: passed; homepage and all three project case studies statically generated.
- Export integrity: passed for five HTML routes and 130 local links/assets, section anchors, SEO files, and working-file exclusions.
- Production dependencies: `npm audit --omit=dev` reports zero vulnerabilities.
- Full development dependency audit: five high-severity reports share the unpatched `braces` dependency used by Next.js's lint tooling (`eslint-config-next` → `@next/eslint-plugin-next` → `fast-glob` → `micromatch` → `braces`). npm's proposed automatic fix downgrades Next.js lint configuration across major versions, so it was not applied. These tools are not shipped in the static site. ESLint 9 is retained because the current Next.js React/import/accessibility plugins do not declare ESLint 10 compatibility.

## Browser verification

Tested the local production export in the in-app browser:

- Homepage at 375×812, 768×1024, and 1440×1000. No document-level horizontal overflow.
- Desktop and mobile screenshots reviewed; fonts and real SplitSafe image load.
- Mobile menu opens/closes, focuses its first link, closes on navigation, and restores toggle focus on Escape.
- Active-section indication updates on navigation/scroll.
- Email copy displays success feedback. `mailto:` uses the supplied Gmail address.
- Three project case-study routes, next-project links, and return-to-project navigation work.
- Skip-to-content target made explicitly focusable for keyboard entry.
- Browser console showed no errors or warnings in the tested pages.
- Read-only DOM checks found no missing image alt attributes or unnamed buttons. A sampled computed-color check passed for 151 text elements. This is a focused check, not a formal accessibility certification; it does not evaluate all possible compositing or assistive-technology behavior.
- Reduced-motion media rules disable smooth scrolling, animation, and transitions. No scroll hijacking or continuously animated background.
- Lighthouse was not run; no numeric performance score is claimed.

## External links and content

- GitHub profile, SplitSafe repository, SplitSafe live site, and ETHGlobal showcase returned HTTP 200.
- LinkedIn returned HTTP 403 to the automated request. The exact user-supplied URL is retained; account/profile availability could not be independently confirmed.
- Corrected email, LinkedIn URL, graduation status, university dates, and Web3 end date from the supplied brief.
- No real updated CV or certificate document was available. CV download is hidden; full certificate completion and issue dates are not claimed.
- InnerCode omitted pending specific contribution evidence and a presentable demo.
- SplitSafe's live landing page was captured as the actual project screenshot. The public ETHGlobal showcase and source code support the hackathon and testnet description. No private financial records or company data appear in the site.

Local review screenshots are in the ignored `.qa/` directory. Build artifacts and research clones are excluded from source publication.
