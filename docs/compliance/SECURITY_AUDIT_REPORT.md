# Security Audit Report

**Project:** EmpPayroll (`emp-payroll` v1.0.0)
**Standards Referenced:** OWASP ASVS / OWASP WSTG, CWE
**Audit Branch:** `compliance-audit-remediation` (from baseline commit `7c4bbc96367f6c89f5aadbad2e9d0058ed3a7b44`)

> **Disclaimer:** No software audit can guarantee 100% security or immunity from cyberattacks.

## 1. Findings & Remediations

| ID | Severity | Finding | Status | Details / Action |
| --- | --- | --- | --- | --- |
| SEC-01 | **HIGH** | `npm audit` reports 2 vulnerabilities (1 moderate, 1 high) in `next`'s bundled `postcss <=8.5.22` (`GHSA-qx2v-qp2m-jg93`, `GHSA-6g55-p6wh-862q`, `GHSA-fxqj-rqcc-2cmp`, `GHSA-r28c-9q8g-f849`) | **OPEN (Mitigated / Major Upgrade Required)** | PostCSS runs only at build time on static CSS; untrusted user input is never passed to PostCSS. Fixing via `npm audit fix --force` requires upgrading to `next@16.5.1` (breaking major version change). Flagged for planned framework upgrade. |
| SEC-02 | **MEDIUM** | Missing HTTP Security Headers & `X-Powered-By` disclosure in `next.config.ts` | **REMEDIATED & VERIFIED** | Added `poweredByHeader: false` and `headers()` setting `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, and `Strict-Transport-Security`. Verified via HTTP `GET http://localhost:3099/` (`200 OK`). |
| SEC-03 | **MEDIUM** | CSV Formula Injection (CWE-1236) in Directory and Department Report CSV exports | **REMEDIATED** | Added `sanitizeCsvCell()` in `src/types/payroll.ts` to prefix leading `=`, `+`, `-`, `@`, `\t`, `\r` with `'` and applied it in `src/app/page.tsx` and `src/app/reports/page.tsx`. |
| SEC-04 | **MEDIUM** | Unvalidated `localStorage` deserialization in `src/context/PayrollContext.tsx` | **REMEDIATED** | Added `isValidEmployee()` runtime type-guard in `src/types/payroll.ts` and filtered parsed records in `PayrollContext.tsx` to prevent corrupted/tampered storage from crashing rendering or numeric formatting. |
| SEC-05 | **LOW** | Missing `maxLength` and `YYYY-MM-DD` date format validation in `EmployeeForm.tsx` | **REMEDIATED** | Added `maxLength` (`100`, `254`, `50`), email length check (`<= 254`), and `YYYY-MM-DD` regex check. |
| SEC-06 | **MEDIUM** | Accessibility gaps: unlinked `<label>` elements in `EmployeeForm.tsx`, modal missing `role="dialog"`/`aria-modal` and Escape handling in `page.tsx`, `<nav>` missing `aria-label` | **REMEDIATED** | Added `htmlFor`/`id`, `aria-invalid`, `role="alert"`, `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, Escape key listener, and `aria-label="Primary navigation"`. |
| SEC-07 | **LOW** | `dotnet-legacy/` targets EOL `.NET 5.0`, calls `app.UseDeveloperExceptionPage()` unconditionally, and sets `AllowedHosts: "*"` | **DOCUMENTED (Legacy Archived)** | `dotnet-legacy/` is not built or deployed. Retained only as reference; should not be deployed without upgrading to a supported .NET LTS version and hardening middleware. |
| SEC-08 | **INFO** | Secret Scan | **PASSED** | PowerShell pattern scan across `src/` and `dotnet-legacy/` found zero hardcoded API keys, tokens, or production credentials (only `(localdb)\MSSQLLocalDB` in `dotnet-legacy/appsettings.json`). |

## 2. Verification & Test Evidence

| Check | Command / Method | Status | Notes |
| --- | --- | --- | --- |
| TypeScript Type Check | `npx.cmd tsc --noEmit` | **PASSED** | Exit code 0 after final edit |
| Production Build | `npm.cmd run build` | **PASSED** | Next.js 15.5.29 compiled and generated all 6 routes cleanly |
| HTTP Security Headers | `next start -p 3099` + `Invoke-WebRequest` | **PASSED** | All 6 security headers verified; `X-Powered-By` absent |
| Dependency Vulnerability Scan | `npm.cmd audit` | **WARNING** | 2 vulnerabilities (1 moderate, 1 high) in `next` -> `postcss` |
| ESLint (`npm run lint`) | `npm.cmd run lint` | **NOT TESTED** | Interactive prompt (`next lint` deprecated in Next 15, no `.eslintrc` configured) |
| Unit / E2E Browser Suite | — | **NOT TESTED** | No automated Jest/Playwright test suite exists in repo |
