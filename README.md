# pdf-parser-web

Next.js 16 frontend for the PDF parser. Upload a PDF, view the extracted Markdown,
download a `.docx`. Talks to `pdf-parser-api` (FastAPI). TypeScript types come from
the backend's OpenAPI spec — no shared package, no monorepo.

## Stack

- Next.js 16 App Router (Server Components by default), Turbopack
- React 19, TypeScript strict
- Tailwind v4 (CSS-first config — see `app/globals.css`)
- `react-markdown` + `remark-gfm` for rendering extracted Markdown
- `openapi-typescript` for backend type generation
- `pnpm` (Node 22)

## Quickstart

```bash
pnpm install
cp -n .env.example .env.local         # set NEXT_PUBLIC_API_BASE if the backend isn't on :8000
pnpm dev                              # http://localhost:3000
```

Backend must be running for uploads to actually parse anything. See `pdf-parser-api`
for how to boot it.

## Layout

```
app/
  page.tsx                Home: upload form + documents list
  loading.tsx             Suspense skeleton while the list loads
  layout.tsx              Root layout, fonts, metadata
  globals.css             Tailwind v4 CSS-first config
  UploadForm.tsx          Client Component — upload + post-upload navigation
  DocumentList.tsx        Server Component — list of summaries
  documents/[id]/
    page.tsx              Server Component — fetch by id, 404 → notFound
    DocumentView.tsx      Client Component — react-markdown + .docx button
    loading.tsx           Suspense skeleton while the detail loads
lib/api/
  client.ts               Generic JSON fetch wrapper (apiFetch<T>)
  documents.ts            Typed helpers for /documents (uses apiFetch + raw fetch for multipart)
  types.generated.ts      Generated from backend OpenAPI — do not edit
```

## Contract with the backend

The contract is the backend's OpenAPI spec at `http://localhost:8000/openapi.json`.
No shared `packages/`, no workspace.

When the backend's Pydantic schemas change:

```bash
# in another shell, start the backend so /openapi.json is reachable
# then, from this repo:
pnpm generate-types          # writes lib/api/types.generated.ts
git add lib/api/types.generated.ts
git commit -m "chore: regenerate backend types"
```

Commit `types.generated.ts` so CI / Vercel don't need the backend running at build
time. `lib/api/documents.ts` re-exports the relevant components as named types
(`DocumentSummary`, `DocumentDetail`, `DocumentList`), so app code never imports
from `types.generated.ts` directly.

## Conventions

- **Server Components by default.** Push `"use client"` as far down the tree as possible — a button is client; the page wrapper is server. Reflexive `"use client"` is the most common anti-pattern.
- **Tailwind v4** uses the CSS-first config (`@import "tailwindcss"`) in `app/globals.css`; there is no `tailwind.config.{ts,js}`.
- **Don't import from `types.generated.ts` directly.** Go through `lib/api/documents.ts` (or a sibling resource module) so resource boundaries stay legible.
- **Read `node_modules/next/dist/docs/` before assuming Next.js behavior.** Next 16 has breaking changes relative to most training data — see `AGENTS.md`.

## Tests

No test runner wired yet — the frontend's contract is validated by `tsc --noEmit`
and the lint config. The integration story lives in the backend's pytest suite.

```bash
pnpm exec tsc --noEmit
pnpm lint
```

## Deployment

Vercel. `vercel link` from this directory; the framework preset auto-detects.
Set `NEXT_PUBLIC_API_BASE` to the deployed backend URL (e.g. the Railway URL of
`pdf-parser-api`).
