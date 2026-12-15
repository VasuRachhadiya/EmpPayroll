# Asset Provenance

## 1. Fonts & Typography

| Asset | Exact Name | Source | Method | License | Commercial Use | Attribution Required |
| --- | --- | --- | --- | --- | --- | --- |
| Primary Sans Font | Plus Jakarta Sans | Google Fonts via `next/font/google` (`src/app/layout.tsx`) | Downloaded at build time and self-hosted by Next.js | SIL Open Font License 1.1 (OFL-1.1) | Permitted | Preserve OFL notice if font files are redistributed |
| Monospace Font | JetBrains Mono | Google Fonts via `next/font/google` (`src/app/layout.tsx`) | Downloaded at build time and self-hosted by Next.js | SIL Open Font License 1.1 (OFL-1.1) | Permitted | Preserve OFL notice if font files are redistributed |

## 2. Icons & UI Graphics

| Asset | Source | License | Notes |
| --- | --- | --- | --- |
| UI Icons (`Users`, `Wallet`, `BarChart3`, `UserPlus`, etc.) | `lucide-react` (`^0.475.0`) | ISC | Bundled locally in JS build; no external SVG/CDN fetches. |
| Department Badges & Progress Bars | Original Tailwind CSS / JSX (`src/components/DepartmentBadge.tsx`, `src/components/EmployeeForm.tsx`) | Project original | No third-party templates or proprietary assets. |

## 3. Seed Data & Sample Content

| Asset | Location | Provenance | Notes |
| --- | --- | --- | --- |
| Seeded Employee Records (9 records) | `src/data/seedEmployees.ts` | Fictional sample data using `@example.com` domains | Safe for demo/testing; not real personal data. |

## 4. Legacy Reference Assets (`dotnet-legacy/`)

| Asset | Location | License | Status |
| --- | --- | --- | --- |
| `favicon.ico` | `dotnet-legacy/wwwroot/favicon.ico` | UNVERIFIED (likely default ASP.NET Core template asset) | Not served by active Next.js app. |
| `bootstrap` | `dotnet-legacy/wwwroot/lib/bootstrap/` | MIT | Local copy; not served by active Next.js app. |
| `jquery` | `dotnet-legacy/wwwroot/lib/jquery/` | MIT | Local copy; not served by active Next.js app. |
| `jquery-validation` | `dotnet-legacy/wwwroot/lib/jquery-validation/` | MIT | Local copy; not served by active Next.js app. |
| `jquery-validation-unobtrusive` | `dotnet-legacy/wwwroot/lib/jquery-validation-unobtrusive/` | Apache-2.0 | Local copy; not served by active Next.js app. |
