# Privacy & Legal Compliance Notes

> **Disclaimer:** This document is a technical compliance assessment, not legal advice. Consult a qualified lawyer in the relevant jurisdiction before using this software with real employee data.

## 1. Current Operational Scope

`EmpPayroll` currently operates as a **client-side demonstration/portfolio application** seeded with 9 fictional records (`@example.com`). Any data entered by a user stays in their own browser's `localStorage` and is never transmitted to a backend server.

## 2. Indian Legal & Regulatory Review

| Law / Regulation | Applicability to Current Demo | Applicability if Used for Real Employees | Key Obligations & Gaps |
| --- | --- | --- | --- |
| **Digital Personal Data Protection Act, 2023 (DPDP Act)** & **DPDP Rules, 2025** | Low / Minimal (no server-side processing of third-party personal data; demo data is fictional) | **HIGH — Mandatory** (employee names, emails, and salary records are digital personal data; note employment-related processing exemptions under Sec. 7(i) still require security safeguards & breach notice) | Would require server-side encryption, access controls, privacy notice, Data Principal rights handling, and breach notification to the DPB/affected individuals. `localStorage` is **not** compliant for real HR payroll. |
| **Information Technology Act, 2000** (Sec. 43A, 72A) & IT (Reasonable Security Practices) Rules, 2011 | Low (no body corporate server processing Sensitive Personal Data or Information) | **HIGH — Mandatory** if processing financial/salary/bank details | Requires reasonable security practices (e.g., ISO/IEC 27001-aligned controls), access control, and consent/contractual basis. |
| **CERT-In Directions (28 April 2022)** | Not applicable to static client-side demo | **Applicable** to organizations operating servers/infrastructure in India | Requires 6-hour incident reporting and 180-day log retention on servers. |
| **Copyright Act, 1957** & **Trade Marks Act, 1999** | Applicable | Applicable | All UI code is original; third-party OSS/fonts comply with MIT/ISC/OFL-1.1/Apache-2.0. No third-party trademarks are misused. |
| **Consumer Protection Act, 2019** / E-Commerce Rules, 2020 | Not applicable (not an e-commerce/consumer sales platform) | Not applicable unless sold as SaaS | If commercialized as SaaS, clear pricing, entity details, and terms of service are required. |

## 3. International Legal & Regulatory Review

- **GDPR / UK GDPR**: Not triggered by a local-only demo with no server-side tracking, cookies, or EU/UK targeting. If deployed as a multi-tenant SaaS serving EU/UK organizations, full Data Processor/Controller obligations, DPA, lawful basis, and data subject rights would apply.
- **CCPA/CPRA**: Not applicable (no sale/sharing of personal information, no commercial business thresholds).
- **COPPA**: Not applicable (not directed at children under 13).
- **ePrivacy**: No cookies or third-party trackers are set; only functional `localStorage` is used.

## 4. Mandatory vs. Voluntary Standards

- **Mandatory (if real PII is ever stored):** Authentication, RBAC, server-side encrypted storage, HTTPS, and legal privacy/employment notices.
- **Best Practice (implemented):** Client-side storage disclosure in footer (`layout.tsx`), zero third-party tracking, self-hosted fonts (`next/font/google`), and strict CSP.
