# CLAUDE.md

## Project: freelance-frontend-starter

The frontend half of the freelance starter pair. Next.js 16 App Router + React 19 +
Tailwind v4, talking to a separate FastAPI backend via OpenAPI-generated types. This
starter is its own repo (or will be once pushed) — it does **not** assume the backend
lives in a sibling directory. The backend URL comes from `NEXT_PUBLIC_API_BASE`.

## Stack & conventions

- **Languages/runtimes:** Node 22, TypeScript strict
- **Package manager:** `pnpm` only — never `npm` / `yarn`
- **Framework:** Next.js 16 App Router. **Server Components by default**; push
  `"use client"` as far down the tree as possible (a button is client; the page wrapper
  is server). Reflexive `"use client"` is the most common anti-pattern here.
- **Styling:** Tailwind v4 with the CSS-first config. No `tailwind.config.{ts,js}`.
- **UI primitives:** shadcn under `components/ui/`. Add new ones with
  `pnpm dlx shadcn@latest add <component>`.
- **API client:** `lib/api/client.ts` — thin `fetch` wrapper. Reads `NEXT_PUBLIC_API_BASE`.
- **Generated types:** `lib/api/types.generated.ts` from the backend's `/openapi.json`
  via `pnpm generate-types`. **Commit the generated file** — CI and Vercel build without
  the backend running.
- **Lint/typecheck:** `pnpm lint`, `pnpm exec tsc --noEmit`.

## Workflows

- **New page/route:** add it under `app/`. Default to a Server Component file (no
  `"use client"` directive). Pull data on the server.
- **New UI primitive:** `pnpm dlx shadcn@latest add <component>` → lands in
  `components/ui/`.
- **Backend schema changed:** regenerate types — `pnpm generate-types` (backend must be
  running on `http://localhost:8000` or override `OPENAPI_URL` in the npm script).
- **Don't:**
  - mark components `"use client"` reflexively
  - hand-edit `lib/api/types.generated.ts`
  - assume Next.js 14/15 APIs apply — read `AGENTS.md`, check `node_modules/next/dist/docs/`
  - introduce a workspace / monorepo layout — this starter is deliberately a single repo

## Backend pairing

The companion starter is `freelance-backend-starter` (FastAPI + Pydantic AI). They are
two separate repos, deployed independently. Types flow one way: backend Pydantic →
OpenAPI → generated TS. **There is no shared `packages/` directory.**

## Current state

Phase 0 scaffolding. Next.js 16 + Tailwind v4 wired and bootable; `lib/api/client.ts`
is the thin fetch wrapper; `components/ui/` and `lib/api/types.generated.ts` are
empty until a real project (or the docchat dogfood) fills them.
