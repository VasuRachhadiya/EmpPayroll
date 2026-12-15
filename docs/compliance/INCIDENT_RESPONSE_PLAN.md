# Incident Response Plan

## 1. Scope
Applies to the `EmpPayroll` web application (`emppayroll.vercel.app`) and its source repository (`VasuRachhadiya/EmpPayroll`).

## 2. Severity Classification
- **Critical/High:** Unauthorized repository push, compromised Vercel deployment token, malicious dependency injection in `package-lock.json`, or accidental commit of secrets/real employee PII.
- **Medium/Low:** Dependency advisory (`npm audit`), CSP/header misconfiguration, or UI bug.

## 3. Response Steps
1. **Contain:** Revoke compromised GitHub/Vercel tokens immediately; roll back Vercel deployment to the last known-good production build; pause deployment if needed.
2. **Assess:** Inspect `git log`, `package-lock.json`, and Vercel deployment logs to determine scope and whether any real personal data was exposed.
3. **Remediate:** Patch or remove affected dependency/code on a clean branch, run `tsc --noEmit` and `npm run build`, and redeploy.
4. **Notify:** If real personal data were ever processed and breached, follow applicable statutory notification timelines (e.g., CERT-In 6-hour window / DPDP Act 2023 Data Protection Board & affected individuals).
5. **Post-Incident Review:** Document root cause and update `SECURITY_AUDIT_REPORT.md` / `REMEDIATION_CHANGELOG.md`.
