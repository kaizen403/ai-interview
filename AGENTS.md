# Repository Guidelines

This repository is a Next.js (App Router) + TypeScript frontend synced with v0.dev and deployed on Vercel. Keep changes focused, consistent, and secure.

## Project Structure & Module Organization
- `app/` App routes, layouts, and pages (e.g., `app/pricing/page.tsx`).
- `components/` Reusable UI components (PascalCase files).
- `lib/` Utilities and helpers (camelCase functions).
- `store/` Client-side state.
- `styles/` Global styles and Tailwind layers.
- `public/` Static assets. Config in `next.config.mjs`, `tailwind.config.ts`, `postcss.config.mjs`.
- Use `.env.local` for secrets; never commit real keys.

## Build, Test, and Development Commands
- `npm run dev` — Start local dev server (http://localhost:3000).
- `npm run build` — Production build.
- `npm run start` — Serve the built app.
- `npm run lint` — Run Next.js ESLint checks.
Use Node 18+ and install deps with `npm ci` for reproducibility.

## Coding Style & Naming Conventions
- TypeScript throughout. Prefer Server Components; add `"use client"` only when required.
- Indentation: 2 spaces. Keep imports ordered: external → internal aliases → relative.
- Components: PascalCase in `components/` (e.g., `PricingCard.tsx`). Pages: `app/<route>/page.tsx`. Hooks: `hooks/useThing.ts`.
- Use Tailwind utility classes; avoid ad‑hoc inline styles. Keep props minimal and typed.

## Testing Guidelines
- No runner is configured yet. If adding tests, prefer:
  - Unit: React Testing Library + Vitest/Jest.
  - E2E: Playwright.
- Name tests `*.test.ts(x)` and colocate or use `__tests__/`. Add a `test` npm script in the same PR.

## Commit & Pull Request Guidelines
- Prefer Conventional Commits: `feat:`, `fix:`, `chore:`, `refactor:`. Example: `feat(components): add PricingCard`.
- PRs must include: clear description, screenshots/GIFs for UI changes, test steps, and linked issues.
- Keep diffs atomic; avoid unrelated refactors or formatting-only churn.

## Security & Configuration Tips
- Store secrets in `.env.local` and Vercel project env vars. Document required names (e.g., `FIRECRAWL_API_KEY`) without values.
- Do not log secrets or commit sample keys.

