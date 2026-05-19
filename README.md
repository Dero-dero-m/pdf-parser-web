# freelance-frontend-starter

Next.js 16 (App Router) + React 19 + Tailwind v4. The frontend half of the freelance
starter pair. Talks to any backend that exposes an OpenAPI spec — types are generated
from the backend's `/openapi.json`, not shared via package linking.

Pair: `freelance-backend-starter` (FastAPI + Pydantic AI). They deploy independently —
frontend to Vercel, backend to Railway/Fly.

## Stack

- Next.js 16 App Router, Turbopack
- React 19, TypeScript strict
- Tailwind v4 (`@tailwindcss/postcss`)
- ESLint 9 + `eslint-config-next`
- `openapi-typescript` for backend type generation
- `pnpm` (Node 22)

## Layout

```
app/                  Next.js App Router routes (Server Components by default)
components/ui/        shadcn primitives (add via `pnpm dlx shadcn@latest add ...`)
lib/api/
  client.ts           thin fetch wrapper (NEXT_PUBLIC_API_BASE)
  types.generated.ts  generated from backend OpenAPI — do not edit
public/               static assets
scripts/              future codegen / build helpers
.claude/              project-scope Claude Code config
AGENTS.md             "this Next.js has breaking changes" warning for agents
```

## Quickstart

```bash
pnpm install
pnpm dev                       # http://localhost:3000
```

### Generating backend types

The contract is the backend's OpenAPI spec, not a shared package. With the backend
running locally:

```bash
pnpm generate-types            # writes lib/api/types.generated.ts
```

Re-run after any backend schema change. The generated file should be committed so CI
and Vercel don't need the backend at build time.

## Conventions

- **Server Components by default.** Push `"use client"` as far down the tree as
  possible — a button is client; the page wrapper is server.
- **Don't import from `lib/api/types.generated.ts` in a Server Component** if you can
  call the backend directly from the server; the generated types are most useful at
  the React/client boundary.
- **Tailwind v4** uses the CSS-first config (`@import "tailwindcss"`) in
  `app/globals.css`; there is no `tailwind.config.{ts,js}`.
- **Read `node_modules/next/dist/docs/` before assuming Next.js behavior.** Next 16
  has breaking changes relative to most training data — see `AGENTS.md`.

## Deployment

Vercel is the default. `vercel link` from this directory; the framework preset
auto-detects. Set `NEXT_PUBLIC_API_BASE` to the deployed backend URL.
