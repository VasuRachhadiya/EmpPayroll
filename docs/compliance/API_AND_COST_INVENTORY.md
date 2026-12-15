# API and Cost Inventory

## 1. External APIs & Paid Services in Code

**None.** The active Next.js application (`src/`) runs 100% client-side using React state and `window.localStorage`. It contains:
- Zero backend API routes
- Zero database connections
- Zero AI/LLM API calls
- Zero payment gateway integrations
- Zero email/SMS/WhatsApp APIs
- Zero analytics or monitoring SDKs

## 2. Hosting & Deployment Platform Inventory

| Service | Provider | Current Plan | Free-Tier Limits & Terms | Commercial Use | Hidden Billing Risk |
| --- | --- | --- | --- | --- | --- |
| Web Hosting & CI/CD | Vercel (`emppayroll.vercel.app` per `README.md`) | Hobby (assumed for personal/demo repo; verify in Vercel Dashboard) | Subject to Vercel Hobby Fair Use limits (bandwidth, builds, serverless invocations) | **Not permitted on Hobby.** Vercel Hobby is strictly for personal, non-commercial projects. Commercial HR/payroll use requires **Vercel Pro** (paid). | Low on Hobby (hard limits/pause rather than surprise overages unless Pro/usage-based add-ons enabled) |
| Source Control | GitHub (`VasuRachhadiya/EmpPayroll`) | Free | Public repo free; Actions minutes subject to monthly cap | Permitted under GitHub Free for standard repos | None (no GitHub Actions workflows currently present) |

## 3. Zero-Cost Recommendations

- Keep the project as a client-side static/Next.js demo on Vercel Hobby **only** for personal portfolio/educational purposes.
- If transitioning to a commercial product or internal company HR tool, budget for **Vercel Pro** (or self-host on an organization-owned server) and add a dedicated, access-controlled backend database.
