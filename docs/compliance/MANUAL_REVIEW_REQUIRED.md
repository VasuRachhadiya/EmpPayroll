# Manual Review Required

The following items require human, legal, or manual operational review and cannot be resolved automatically by code changes:

1. **Vercel Plan Eligibility (Commercial vs. Personal):**
   - `README.md` references `https://emppayroll.vercel.app`. Vercel's Hobby tier is strictly limited to personal, non-commercial use. Confirm in the Vercel Dashboard whether the project is on Hobby or Pro, and upgrade to Pro (or self-host) before any commercial or internal business use.
2. **Next.js 16 Major Upgrade (`npm audit` PostCSS Advisory):**
   - `npm audit` flags 2 vulnerabilities in `next`'s bundled `postcss <=8.5.22`. Resolving them via `npm audit fix --force` upgrades `next` from `15.5.29` to `16.5.1` (a breaking major release). Schedule a dedicated upgrade and regression test pass.
3. **Production HR / Payroll Legal & Security Architecture:**
   - **Do not use the current client-side `localStorage` architecture for real employee PII or payroll.** Real-world HR deployment in India requires compliance with the DPDP Act, 2023 / DPDP Rules, 2025, IT Act, 2000 (Sec. 43A), authentication, RBAC, encrypted server-side storage, audit logging, and a finalized Privacy Policy.
4. **Repository Root `LICENSE` File:**
   - The repository has `"private": true` in `package.json` and no `LICENSE` file. Decide whether to add an open-source license (e.g., MIT) or keep all rights reserved.
5. **Manual Accessibility & Browser Testing:**
   - Automated checks cannot certify WCAG 2.2 compliance. Manually test keyboard-only navigation, screen reader announcements (NVDA/VoiceOver), color contrast, and responsive layouts across browsers.
6. **ESLint Configuration:**
   - `npm run lint` currently prompts interactively (`next lint` is deprecated in Next.js 15). Migrate to ESLint flat config (`npx @next/codemod@canary next-lint-to-eslint-cli .`) if automated CI linting is desired.
7. **Legacy `dotnet-legacy/` Disposition:**
   - `dotnet-legacy/` targets EOL `.NET 5.0` and contains an unverified `favicon.ico`. Consider removing it from `main` (it remains in Git history) if no longer needed.
