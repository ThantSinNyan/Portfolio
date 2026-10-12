# Portfolio content verification

Reviewed 10 October 2026. The supplied portfolio brief is the primary source for personal information, employment, education, AI Automated Reporting Workflow, and Traco Eco. This note records public-source checks; it does not certify deployed services or security.

## SplitSafe — include as the featured project

Public repository: https://github.com/ThantSinNyan/splitsafe

Repository snapshot reviewed: `f7ae047` (`.research/splitsafe`). The README points to https://splitsafe.vercel.app/ as the live app. The user supplied https://ethglobal.com/showcase/splitsafe-j05j3 as the showcase; the showcase itself was not inspected in this bounded source review.

| Safe content claim                                                                | Source evidence                                                                                                                                                             |
| --------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Full-stack group expense management hackathon application                         | User brief; public README; app routes, data access layer, SQL schema                                                                                                        |
| Private groups, member/admin invitations, budgets, expenses, and balance tracking | `lib/storage.ts`, `supabase/schema.sql`, `components/group-workspace.tsx`                                                                                                   |
| Equal expense splits across selected members                                      | `lib/storage.ts:553` divides expense amount by selected member count, then creates unpaid split records                                                                     |
| Email/password and Google authentication, with a guest demo path                  | `components/auth-page.tsx:63`, `:83`, `:102`, `:210`; `components/auth-provider.tsx`; `lib/local-demo.ts`                                                                   |
| Supabase PostgreSQL data model with membership-based row-level policies           | `supabase/schema.sql:472` onward; this verifies policy definitions, not a security audit or deployed configuration                                                          |
| AI spending summaries and balance explanations                                    | `app/api/ai-summary/route.ts` calls Gemini 2.5 Flash from a server route; returns rule-based summaries when unavailable                                                     |
| Receipt/payment-slip scanning with fields reviewed before adding an expense       | `app/api/scan-receipt/route.ts`, `components/SmartSlipScanModal.tsx`; extracts merchant, title, amount, currency, date, category, payment method, reference, and confidence |
| Settlement records and a testnet dUSDC demonstration                              | `lib/storage.ts:591` onward; `contracts/DemoUSDC.sol`; `app/api/verify-token-settlement/route.ts` checks successful receipt and matching ERC20 Transfer logs                |
| 0G Galileo default network with Base Sepolia fallback                             | `lib/networks.ts`, `lib/wagmi.ts`, README                                                                                                                                   |
| Optional AXL-ready settlement routing                                             | `lib/axl.ts`, `app/api/axl/settlement/route.ts:92`; actual forwarding requires a configured endpoint, otherwise an `axl-ready` fallback is returned                         |

Verified stack from `package.json` and source: Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, Supabase/PostgreSQL, Google Gemini API, wagmi, viem, RainbowKit, Hardhat, and a testnet Solidity ERC20. The README and deployment files support Vercel as the intended host.

Recommended short copy: “An AI-powered group expense application for recording shared spending, reviewing receipt details, and understanding who owes what. Built with Next.js, Supabase, and Gemini, with a clearly labeled testnet settlement demo.”

Contribution confidence is strong for the user-provided broad scope: full-stack development, application workflows, backend/database integration, and AI features. The public GitHub commit API attributes all 29 listed commits to Thant Sin Nyan / `ThantSinNyan`, including initial MVP (`4b7a5ff`), authenticated workspaces (`af28326`), slip scanning (`c7c5ad4`, `b648c93`), testnet settlement (`fab6b8a`), and AXL routing (`7212db0`). Avoid claiming exclusive authorship, adoption figures, prizes, revenue, or independently measured reliability.

Important boundaries:

- dUSDC is a fake token with no real value; describe settlement as a testnet demonstration, never a production financial service.
- AXL-ready code does not prove that an external AXL endpoint is configured or in live use.
- Gemini integration exists in source, but the deployed key and live extraction/summary behavior were not tested here.
- Guest mode can use local demo data. Do not imply that guest screenshots show real customer activity.
- Receipt scanning still requires user review; do not claim accuracy statistics.
- Do not infer automated invite-email delivery solely from the README. The README labels Resend optional/future.

## Images

The SplitSafe repository contains `public/splitsafe-logo.png`, `public/splitsafe-logo-full.png`, and `public/splitsafe-cover.png`, plus app icons. The cover was visually inspected: it is branded wordmark artwork on a light background, not an application screenshot. No real app screenshots were found in this repository snapshot. Reuse the logo/cover as brand artwork with accurate labels, or capture the live guest demo for an actual screenshot. Do not present an invented dashboard as an actual product capture.

## Optional InnerCode — omit from this portfolio release

Public repositories inspected:

- https://github.com/ThantSinNyan/InnerCode — Java 21/Spring Boot 3.4 backend (`.research/innercode`, snapshot `5c53e88`). `pom.xml` confirms Spring Security, JPA, PostgreSQL, OpenFeign, and Thymeleaf. Controllers/services implement reflection responses and storage/retrieval of generated astrology-themed personal overviews, calling another service through OpenFeign. No substantive README is present. The latest local commit is authored by another person; ownership alone does not establish the user's exact contribution.
- https://github.com/ThantSinNyan/frontend-inner-code — public `dev` branch. `package.json` confirms Vue 3, TypeScript, Vite, Pinia, Vue Router, and Axios. Its README is still the generic Vue/Vite scaffold. Its public image tree contains many general theme/template assets, not verified project screenshots.
- https://github.com/ThantSinNyan/inner-code-data-rectriver — public `main` branch. The exact repository spelling is **rectriver**. `requirements.txt` confirms FastAPI, OpenAI SDK, PyMuPDF, FAISS, and geospatial/astrology libraries; the tree contains overview/plan controllers and services. Dependencies alone do not verify production RAG, clinical validity, or the user's specific implementation contribution.

These repositories contain substantial implementation, but no verified presentable demo, contribution scope, project narrative, or current screenshots were established. Omission follows the user's preference to exclude optional work that lacks a strong, documented presentation. A future case study should first confirm the user's specific role, current app status, and suitable screenshots. Do not claim medical or therapeutic efficacy.

## User-supplied projects and omissions

- AI Automated Reporting Workflow: use only the sanitized n8n, ChatGPT, SQL, API, scheduling, analysis, and email-reporting description from the brief. No public repository/demo was supplied. Use an original high-level workflow diagram without confidential business records or internal details.
- Traco Eco: use the user-confirmed 2024 university team project, four-person team, e-commerce aggregator concept, planning, requirements, UI/UX direction, documentation, and API integration support. No repository or working demo was verified; do not add stack claims or invented links.
- No verified current CV or certificate was discovered during this bounded project-source review. The main implementation should separately inspect its existing assets and omit unsupported download/completion claims.
