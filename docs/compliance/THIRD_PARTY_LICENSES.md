# Third-Party Licenses

> **Note:** License data for the active Next.js application is derived from `package-lock.json` (106 total packages). The repository itself has `"private": true` in `package.json` and no root `LICENSE` file.

## 1. License Distribution Summary (npm)

| License Identifier | Package Count | Scope | Key Obligations |
| --- | --- | --- | --- |
| `MIT` | 56 | Prod & Dev | Preserve copyright and permission notices. |
| `Apache-2.0` | 16 | Prod & Dev | Preserve copyright/NOTICE, state changes, patent grant. |
| `LGPL-3.0-or-later` | 10 | Prod (optional native `@img/sharp-libvips-*`) | Dynamic linking / relinking rights & LGPL notice if server binary/container is redistributed. |
| `Apache-2.0 AND LGPL-3.0-or-later` | 3 | Prod (`@img/sharp-win32-*`) | Same as above. |
| `Apache-2.0 AND LGPL-3.0-or-later AND MIT` | 1 | Prod (`@img/sharp-wasm32`) | Same as above. |
| `MPL-2.0` | 12 | Dev (`lightningcss*`) | File-level copyleft if `lightningcss` source files are modified and distributed. |
| `ISC` | 3 | Prod & Dev (`lucide-react`, etc.) | Preserve copyright and permission notices. |
| `0BSD` | 2 | Prod & Dev | Permissive, no attribution required. |
| `BSD-3-Clause` | 1 | Prod/Dev | Preserve copyright, conditions, and disclaimer. |
| `CC-BY-4.0` | 1 | Prod (`caniuse-lite`) | Attribution required if redistributed. |
| `BlueOak-1.0.0` | 1 | Dev (`graceful-fs`) | Permissive modern license. |

## 2. Direct Dependencies (`package.json`)

| Package | Version Spec | Installed Version | License | Commercial Use |
| --- | --- | --- | --- | --- |
| `next` | `^15.3.0` | `15.5.29` | MIT | Permitted |
| `react` | `^19.0.0` | `19.x` | MIT | Permitted |
| `react-dom` | `^19.0.0` | `19.x` | MIT | Permitted |
| `lucide-react` | `^0.475.0` | `0.475.x` | ISC | Permitted |
| `tailwindcss` | `^4.0.0` | `4.x` | MIT | Permitted |
| `@tailwindcss/postcss` | `^4.0.0` | `4.x` | MIT | Permitted |
| `typescript` | `^5.7.0` | `5.7.x` | Apache-2.0 | Permitted |
| `@types/node` | `^22.0.0` | `22.x` | MIT | Permitted |
| `@types/react` | `^19.0.0` | `19.x` | MIT | Permitted |
| `@types/react-dom` | `^19.0.0` | `19.x` | MIT | Permitted |

## 3. Legacy Reference Dependencies (`dotnet-legacy/`)

- `Microsoft.EntityFrameworkCore.SqlServer` `5.0.17` — MIT License (TargetFramework `net5.0`, End of Life).
- `Bootstrap` (`dotnet-legacy/wwwroot/lib/bootstrap`) — MIT License.
- `jQuery` (`dotnet-legacy/wwwroot/lib/jquery`) — MIT License.
- `jQuery Validation` (`dotnet-legacy/wwwroot/lib/jquery-validation`) — MIT License.
- `jQuery Validation Unobtrusive` (`dotnet-legacy/wwwroot/lib/jquery-validation-unobtrusive`) — Apache-2.0 License.

## 4. Copyleft & Attribution Risk Notes

- **`@img/sharp-*` (`LGPL-3.0-or-later`)**: Pulled transitively by `next` as optional native image optimization libraries. When deployed as a hosted web application (SaaS/Vercel) without distributing server binaries, LGPL-3.0 copyleft is not triggered; if packaged into a redistributable Docker container or desktop app, LGPL-3.0 compliance (notice + relinking) applies.
- **`caniuse-lite` (`CC-BY-4.0`)**: Included in `NOTICE`.
- **Root Project License**: No `LICENSE` file exists in the repository root. If the repository is public on GitHub, all rights remain reserved by default unless an explicit license is added.
