# Compliance Audit Report — EmpPayroll

**Audit Date:** 2026-12-15
**Baseline Commit:** `7c4bbc96367f6c89f5aadbad2e9d0058ed3a7b44` (`main`)
**Remediation Branch:** `compliance-audit-remediation`

> **Important:** This report documents technical, licensing, privacy, and security observations to reduce preventable risks. It does not constitute legal advice and does not guarantee immunity from lawsuits, penalties, cyberattacks, or regulatory action.

---

## A. Project Details

- **Project Name:** EmpPayroll (`emp-payroll` v1.0.0)
- **Technology Stack:** Next.js `15.5.29` (App Router), React `19.0.0`, TypeScript `5.7`, Tailwind CSS `v4`, `lucide-react` `^0.475.0`. Legacy reference in `dotnet-legacy/`: ASP.NET Core 5.0 MVC + EF Core SqlServer `5.0.17`.
- **Architecture:** 100% client-side Single Page Application / prerendered Next.js App Router pages using React Context (`PayrollContext`) and browser `window.localStorage` (`emp_payroll_employees_v1`). No backend API routes, no active database, no authentication.
- **Hosting:** Vercel (`emppayroll.vercel.app` per `README.md`), deployed from GitHub (`VasuRachhadiya/EmpPayroll`).
- **Deployment Type:** Public web application (static/edge-hosted Next.js demo).
- **Project Purpose:** Employee directory, compensation breakdown, onboarding/editing, printable payslips, and department payroll analytics (currently seeded with 9 fictional `@example.com` records).

---

## B. External Resource Inventory

- **CDN Providers:** None at runtime.
- **Font Providers:** `Plus_Jakarta_Sans` and `JetBrains_Mono` loaded via `next/font/google` in `src/app/layout.tsx`. Next.js downloads these at **build time** and serves them from `'self'` at runtime (zero runtime requests to Google). Both fonts are licensed under SIL OFL 1.1.
- **External Scripts / Analytics / Auth / Payments / AI:** None.
- **Icons:** `lucide-react` (ISC License, bundled locally).
- **Details:** See [CDN_AND_EXTERNAL_SERVICES.md](docs/compliance/CDN_AND_EXTERNAL_SERVICES.md) and [ASSET_PROVENANCE.md](docs/compliance/ASSET_PROVENANCE.md).

---

## C. Cost Inventory

- **Free Services:** GitHub Free (repository hosting), Vercel Hobby (assumed; **non-commercial only**), `next/font/google` (build-time).
- **Paid / Usage-Based Services:** None in application code.
- **Hidden Billing / Terms Risk:** Vercel Hobby prohibits commercial use. If used for commercial HR/payroll or business operations, **Vercel Pro** (paid) is required.
- **Details:** See [API_AND_COST_INVENTORY.md](docs/compliance/API_AND_COST_INVENTORY.md).

---

## D. Intellectual Property and Licenses

- **Dependency Licenses (`package-lock.json`, 106 packages):**
  - Permissive: `MIT` (56), `Apache-2.0` (16), `ISC` (3), `0BSD` (2), `BSD-3-Clause` (1), `BlueOak-1.0.0` (1, dev-only).
  - Weak Copyleft / Attribution: `MPL-2.0` (12, `lightningcss*` dev-only), `CC-BY-4.0` (1, `caniuse-lite`), `LGPL-3.0-or-later` / `Apache-2.0 AND LGPL-3.0-or-later` (14, optional `@img/sharp-*` native image libraries pulled by `next`).
- **Asset Ownership:** UI code and components are original; seed data uses fictional `@example.com` addresses. `dotnet-legacy/wwwroot/favicon.ico` origin is `UNVERIFIED`.
- **Root License:** No `LICENSE` file in repository root (`"private": true` in `package.json`).
- **Details:** See [THIRD_PARTY_LICENSES.md](docs/compliance/THIRD_PARTY_LICENSES.md), [DEPENDENCY_INVENTORY.md](docs/compliance/DEPENDENCY_INVENTORY.md), [sbom.cdx.json](docs/compliance/sbom.cdx.json), and [NOTICE](NOTICE).

---

## E. Security Assessment

- **Vulnerabilities Found:**
  - **HIGH (Open / Mitigated):** `npm audit` reports 2 vulnerabilities (1 moderate, 1 high) in `next`'s bundled `postcss <=8.5.22`. Build-time only; fixing requires breaking upgrade to `next@16.5.1`.
  - **MEDIUM (Remediated):** Missing HTTP security headers & `X-Powered-By` disclosure; CSV formula injection (CWE-1236) in CSV exports; unvalidated `localStorage` deserialization; form/modal accessibility gaps.
  - **LOW (Legacy):** `dotnet-legacy/` targets EOL `.NET 5.0` with `UseDeveloperExceptionPage()` and `AllowedHosts: "*"` (not deployed).
- **Test Evidence:**
  - `npx.cmd tsc --noEmit`: **PASSED**
  - `npm.cmd run build`: **PASSED** (Next.js 15.5.29, 6/6 routes)
  - Live HTTP header verification (`next start -p 3099`): **PASSED** (all 6 headers present, `X-Powered-By` removed)
  - `npm.cmd audit`: **WARNING** (2 vulnerabilities in `next` -> `postcss`)
  - `npm.cmd run lint`: **NOT TESTED** (interactive ESLint setup prompt)
- **Details:** See [SECURITY_AUDIT_REPORT.md](docs/compliance/SECURITY_AUDIT_REPORT.md).

---

## F. Legal and Regulatory Assessment

- **India:** Current client-side demo with fictional data has minimal exposure, **but** using this app for real employee PII/salaries would trigger mandatory obligations under the **Digital Personal Data Protection Act, 2023**, **DPDP Rules, 2025**, and **Information Technology Act, 2000** (Sec. 43A), for which `localStorage`-only storage without auth/encryption is **NON-COMPLIANT**.
- **International:** GDPR/UK GDPR, CCPA/CPRA, and COPPA are not triggered by the current local-only demo with no tracking or EU/UK targeting, but would apply if commercialized internationally.
- **Hosting Terms:** Vercel Hobby restricts usage to personal, non-commercial projects.
- **Details:** See [PRIVACY_COMPLIANCE_NOTES.md](docs/compliance/PRIVACY_COMPLIANCE_NOTES.md), [DATA_FLOW_MAP.md](docs/compliance/DATA_FLOW_MAP.md), [PRIVACY_POLICY_DRAFT.md](docs/compliance/PRIVACY_POLICY_DRAFT.md), [DATA_RETENTION_POLICY.md](docs/compliance/DATA_RETENTION_POLICY.md), and [THIRD_PARTY_PROCESSORS.md](docs/compliance/THIRD_PARTY_PROCESSORS.md).

---

## G. Changes Implemented

- **Files Modified:** `next.config.ts`, `src/types/payroll.ts`, `src/context/PayrollContext.tsx`, `src/app/page.tsx`, `src/app/reports/page.tsx`, `src/components/EmployeeForm.tsx`, `src/components/Navbar.tsx`, `src/app/layout.tsx`.
- **Dependencies Added / Removed:** None.
- **Features Preserved:** All directory, search/filter/sort, onboarding, editing, payslip printing, department analytics, CSV export, and demo reset features preserved.
- **Details:** See [REMEDIATION_CHANGELOG.md](docs/compliance/REMEDIATION_CHANGELOG.md).

---

## H. Outstanding Issues

| Severity | Issue | Recommended Solution | Review Needed |
| --- | --- | --- | --- |
| **HIGH** | `next` -> `postcss` vulnerabilities in `npm audit` | Plan major upgrade to `next@16.x` with regression testing | Developer |
| **HIGH** (if real PII) | Client-side `localStorage` without auth/encryption is unsuitable for real HR payroll | Add backend auth, RBAC, encrypted DB, and DPDP/IT Act controls before real-data use | Developer & Legal |
| **MEDIUM** | Vercel Hobby plan non-commercial restriction | Verify plan in Vercel Dashboard; upgrade to Pro for any commercial/business use | Owner / Legal |
| **LOW** | No root `LICENSE` file; `dotnet-legacy/` EOL `.NET 5.0` & unverified `favicon.ico` | Add desired `LICENSE` file; archive/remove `dotnet-legacy/` if unneeded | Owner |
| **INFO** | ESLint not configured; no automated unit/E2E tests; manual WCAG 2.2 review needed | Configure ESLint CLI, add tests, and perform manual accessibility testing | Developer |

---

## I. Final Assessment

- **Runtime Security Headers, Input Hygiene & CSV Export:** **COMPLIANT WITH CHECKED REQUIREMENT** (verified via build and live HTTP header check).
- **CDN, Cost & Zero-Paid-API Posture (Demo Scope):** **COMPLIANT WITH CHECKED REQUIREMENT** (zero runtime CDNs, zero paid APIs).
- **Dependency Vulnerability Posture (`npm audit`):** **POTENTIAL RISK** (2 `postcss` advisories in `next@15.5.29` requiring major upgrade to Next.js 16).
- **Production HR / Real-Employee Payroll Readiness:** **NON-COMPLIANT** (current client-side `localStorage` architecture is for demo/portfolio use only).
- **Accessibility Certification (WCAG 2.2) & ESLint:** **NOT VERIFIED** (manual screen-reader/keyboard testing and ESLint setup required).

See [MANUAL_REVIEW_REQUIRED.md](docs/compliance/MANUAL_REVIEW_REQUIRED.md) for required follow-up decisions.
