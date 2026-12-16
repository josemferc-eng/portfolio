<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Repo snapshot (verified)
- Stack: Next.js (App Router), React 19, TypeScript (`strict`, `noEmit`). No test framework configured.
- Package manager: npm (lockfile `package-lock.json`). Scripts: `npm run dev` | `npm run build` | `npm run start` | `npm run lint` (`next lint`).
- No CI, no `.github/workflows`, no README; `REFERENCIAS.md` is design reference notes (Spanish).

## Commands (use these exact forms)
- Dev: `npm run dev` (Turbopack enabled via config: `turbopack.root = process.cwd()`).
- Lint: `npm run lint` (Next.js ESLint flow). No separate ESLint config file found; behavior follows `next lint`.
- Typecheck: no script; run `npx tsc --noEmit` (respects `tsconfig.json`).
- Build/start: `npm run build`, `npm run start`.
- No single-test command exists (no test runner). Do not invent one.

## Routing / i18n (custom, not next-intl/plugin)
- Root `app/page.tsx` redirects to `/en`.
- Localized pages under `app/[locale]/page.tsx` with `generateStaticParams()` from `app/i18n.ts` (`locales: en|es|pt`).
- Copy/content helpers live in `app/i18n.ts`; structured content in `app/data.ts`. UI composition in `app/HomeView.tsx`, `app/Preview.tsx`, `app/Stack.tsx`.
- `app/layout.tsx` is the root layout; it sets `html lang="en"` and site metadata (hardcoded). Locale-specific text comes from `i18n`/data, not from root `lang` switching—be careful if changing locale behavior.
- `app/services/page.tsx` exists (separate route). Confirm behavior by reading before edits.

## Code conventions / gotchas
- TypeScript strict; avoid `any`. Prefer existing patterns in `app/*` (client/server split only if already used—check file before adding `"use client"`).
- Styling: global CSS in `app/globals.css` (no Tailwind/CSS Modules detected). Match existing class naming and structure.
- Assets: `public/` (e.g. images referenced by pages/components). Keep paths consistent with current usage.
- `next.config.mjs`: `reactStrictMode`, `devIndicators: false`, `turbopack.root`. Don’t add config changes unless necessary; if you do, verify against installed Next docs in `node_modules/next/dist/docs/`.
- Generated files: `.next/`, `next-env.d.ts` are build artifacts—don’t hand-edit `.next/*`.

## When verifying changes
- Minimum sanity: `npm run lint` and `npx tsc --noEmit` (and `npm run build` if routing/build behavior changes).