# CDN and External Services Audit

## 1. Runtime External Resources (Active Next.js App)

A full scan of `src/` confirmed **zero runtime third-party CDN `<script>`, `<link>`, image, video, map, captcha, analytics, or widget embeds**.

| Resource | Provider | Purpose | Runtime Network Call? | Privacy Implications | Security Risk |
| --- | --- | --- | --- | --- | --- |
| `Plus_Jakarta_Sans`, `JetBrains_Mono` | Google Fonts (via `next/font/google`) | Typography | **No** (fetched at build time, served from `'self'`) | End-user IP/headers are **not** sent to Google at runtime | Low (self-hosted at build) |
| `lucide-react` icons | Bundled npm package | UI icons | **No** (bundled in JS) | None | Low |

## 2. Build-Time External Resources

- **npm Registry (`registry.npmjs.org`)**: Used during `npm install` to resolve packages in `package-lock.json`.
- **Google Fonts (`fonts.googleapis.com` / `fonts.gstatic.com`)**: Contacted by Next.js **only during `npm run build`** to download `Plus Jakarta Sans` and `JetBrains Mono` for local self-hosting.

## 3. Legacy Reference App (`dotnet-legacy/`)

- `dotnet-legacy/Views/Shared/_Layout.cshtml` loads Bootstrap and jQuery from local `~/lib/...` paths (no external CDNs).
- `dotnet-legacy/Properties/launchSettings.json` contains `http://localhost:5055` for local development only.

## 4. Remediations Applied

- Enforced `Content-Security-Policy` in `next.config.ts` (`default-src 'self'; font-src 'self' data:; connect-src 'self'; img-src 'self' data: blob:; object-src 'none'; frame-ancestors 'none'`) so no unauthorized external CDN scripts, fonts, or connections can load at runtime.
