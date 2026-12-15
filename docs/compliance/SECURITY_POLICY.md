# Security Policy

## Supported Versions

| Version / Branch | Supported |
| --- | --- |
| `main` / `compliance-audit-remediation` (Next.js 15) | Yes |
| `dotnet-legacy/` (.NET 5.0 MVC) | No (Archived legacy reference; .NET 5.0 is End of Life) |

## Security Controls Implemented

- HTTP security headers (`Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security`) and `poweredByHeader: false` in `next.config.ts`.
- CSV formula injection neutralization (`sanitizeCsvCell` in `src/types/payroll.ts`).
- Runtime schema validation for `localStorage` deserialization (`isValidEmployee`).
- Zero runtime third-party scripts or CDNs.

## Reporting a Vulnerability

Please report security issues privately to the repository maintainer via GitHub Security Advisories or direct maintainer contact rather than opening a public issue with exploit details.
