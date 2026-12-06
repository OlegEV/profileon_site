# AGENTS.md

## Project Overview

**Profileon Site** — the marketing/landing website for **Профилеон (Profileon)**, a Russian manufacturer of polycarbonate tubes. It is a single-page Russian-language landing site (`profileon.ru`) with product information, a chemical-resistance table, FAQ, and a contact form that sends email via SMTP.

The codebase started from the Z.ai Code Scaffold (see `README.md`), so it contains a large shadcn/ui component library and dependencies (Prisma, NextAuth, TanStack Query, DND Kit, Recharts, etc.) that are **mostly unused** by the actual site. The live functionality is:

- `src/app/page.tsx` — the entire landing page (single client component, ~720 lines, all content hardcoded in Russian).
- `src/app/api/contact/route.ts` — POST endpoint for the contact form; validates input and sends an email via `nodemailer` over SMTP (Timeweb by default).
- `src/app/api/route.ts` — trivial health-check GET returning `{ message: "Hello, world!" }`.

## Technology Stack

- **Framework**: Next.js 16 (App Router), React 19, TypeScript 5 (strict mode, but `noImplicitAny: false`).
- **Package manager / runtime**: **Bun** (`bun.lock`; production runs via `bun .next/standalone/server.js`). Use `bun`/`bunx`, not npm/npx.
- **Styling**: Tailwind CSS 4 (via `@tailwindcss/postcss`) + shadcn/ui components (Radix UI primitives) in `src/components/ui/`. Brand colors: primary `#0099FF` (blue), accent `#FF6600` (orange), defined in `src/app/globals.css`.
- **Fonts**: Montserrat (headings) and Roboto (body) via `next/font/google`, with Cyrillic subsets.
- **Database**: Prisma + SQLite (`prisma/schema.prisma` has only scaffold `User`/`Post` models; **not used by the site**). `src/lib/db.ts` exports a singleton `PrismaClient`.
- **Email**: `nodemailer`, configured through `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD` env vars (defaults to `smtp.timeweb.ru:465`, secure).
- **Analytics**: Yandex.Metrika (counter id 106948090) inlined in `src/app/layout.tsx`.
- **Linting**: ESLint 9 flat config (`eslint.config.mjs`) with `eslint-config-next`; nearly all strict rules are disabled.

## Build and Development Commands

```bash
bun install          # install dependencies
bun run dev          # dev server on port 3000 (tees output to dev.log)
bun run build        # production build + copies static/public into .next/standalone
bun start            # run production standalone server with Bun (tees to server.log)
bun run lint         # ESLint

bun run db:push      # prisma db push
bun run db:generate  # prisma generate
bun run db:migrate   # prisma migrate dev
bun run db:reset     # prisma migrate reset
```

Notes:

- `next.config.ts` sets `output: "standalone"`, `typescript.ignoreBuildErrors: true`, and `reactStrictMode: false`. **TypeScript errors do not fail the build** — do not rely on `bun run build` to catch type errors.
- There is **no test suite** and no test framework configured. Verification = `bun run lint` + `bun run build` + manual check at `http://localhost:3000`.
- Dev mode needs `DATABASE_URL` only if you touch Prisma (site itself doesn't use the DB). The contact API needs SMTP env vars to actually send mail; without them it logs the error and still returns success to the user.

## Code Organization

```
src/
├── app/                  # Next.js App Router
│   ├── layout.tsx        # Root layout: fonts, metadata (RU), Yandex.Metrika, Toaster
│   ├── page.tsx          # The entire landing page (client component)
│   ├── globals.css       # Tailwind + theme tokens (brand colors, .gradient-hero, .gradient-opal, .shadow-glass, .shadow-card)
│   └── api/
│       ├── route.ts          # GET hello-world
│       └── contact/route.ts  # POST contact form -> nodemailer
├── components/ui/        # Full shadcn/ui component set (only a few are used: button, input, textarea, accordion, toaster/sonner)
├── hooks/                # use-mobile, use-toast (shadcn helpers)
└── lib/
    ├── utils.ts          # cn() — clsx + tailwind-merge
    └── db.ts             # PrismaClient singleton (unused by site pages)
```

Path alias: `@/*` → `./src/*`.

Other directories:

- `public/` — images referenced by the landing page (`logo.png`, `many_tubes.jpeg`, `caps.jpg`, `color_comparison.png`, `lamp_example.png`, `aquarium_example.png`, `pack.jpeg`, `partitions.jpeg`, `level.jpeg`, `dig_crafts.png`, etc.).
- `prisma/` — schema only; no migrations committed.
- `db/` — local SQLite file (`custom.db`).
- `examples/websocket/` — scaffold sample code, ignored by ESLint; do not treat as part of the app.
- `.zscripts/` — scaffolding-environment shell scripts (reference `/home/z/my-project`); not used for normal development.
- `mini-services/`, `upload/`, `download/` — auxiliary assets/artifacts, not part of the app build.

## Code Style Guidelines

- **Language of the product is Russian**: all user-facing copy, error messages, email subjects/bodies are in Russian. Code comments and identifiers are in English. Keep it that way.
- TypeScript + functional React components; the page uses `'use client'` with `useState` for the form.
- Styling with Tailwind utility classes; brand colors are used inline as hex (`#0099FF`, `#FF6600`) or via theme tokens. Custom classes `gradient-hero`, `gradient-opal`, `shadow-glass`, `shadow-card` live in `globals.css` — reuse them.
- Headings use `font-['Montserrat']`.
- Use `cn()` from `@/lib/utils` when composing conditional class names; use shadcn/ui components from `@/components/ui` rather than introducing new UI libraries.
- Lint rules are deliberately permissive (`no-explicit-any`, `no-console`, etc. are off) — match the surrounding code rather than enforcing stricter rules.

## Testing Instructions

There are no automated tests. To verify a change:

1. `bun run lint` — should pass.
2. `bun run build` — must succeed (but remember type errors are ignored by the build).
3. Run `bun run dev` and check the page manually, especially the contact form (`POST /api/contact`).

## Deployment

- **Docker** (primary): multi-stage `Dockerfile` based on `oven/bun:1`, produces a standalone server. Runtime runs as non-root user `nextjs`, port `3000`, `DATABASE_URL=file:/app/data/prod.db`, SQLite data persisted in the `profileon_data` volume (`docker-compose.yml`, container name `profileon_site`, healthcheck on port 3000). Env vars are loaded from `.env.docker` (not committed — do not create or read it unless asked).
- `publish-docker.ps1` — PowerShell script to build and push the image to `ghcr.io` (uses `GITHUB_USER`/`GITHUB_TOKEN` or `.env.docker`).
- **Caddy** (`Caddyfile`): reverse proxy on port 81 → `localhost:3000`, with an extra `?XTransformPort=` query override used by the scaffolding environment.

## Security Considerations

- Secrets are expected via environment variables (`SMTP_*`, `DATABASE_URL`, GitHub tokens) — never hardcode or commit them; `.env*` files are gitignored.
- The contact endpoint validates required fields and email format, but **does not escape user input in the HTML email template** — be careful when modifying `src/app/api/contact/route.ts` (potential HTML injection in outgoing mail).
- Email-sending failures are swallowed (logged only) and the API still returns success — intentional behavior so the form never appears broken; preserve it unless asked otherwise.
- The Docker image runs as a non-root user; keep it that way.
