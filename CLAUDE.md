# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

Package manager is **yarn** (see `yarn.lock`). Node: `lts/*` (per CI).

```bash
yarn install         # install deps
yarn dev             # Vite dev server on http://localhost:5173 (auto-opens browser)
yarn build           # production build (tsc + vite build)
yarn preview         # preview built bundle
yarn lint            # ESLint on the repo
yarn release         # semantic-release (CI-only; runs from `main` via .github/workflows/release.yaml)
```

No test runner is configured.

## Architecture

This is a **Vite + React 19 + TypeScript** microfrontend template (name in `package.json`: `microfrontend-template`). It is designed to be mounted into a host page alongside other microfrontends, so **root-ID uniqueness is a hard rule** (see "Mandatory rules" below).

### Entry flow

1. `index.html` declares a container: `<div id="app"></div>` (this is the root-ID that must be renamed per microfrontend — see rule #1).
2. `src/main.tsx` resolves that container, renders `<App />` wrapped in `StrictMode`, and shows a hard-coded error in `document.body` if the container is missing.
3. `src/app/index.tsx` composes `AppProviders` → `<EnvConfigBanner />` (surfaces env validation errors as a visible banner) → `AppRoutes`.
4. `src/app/providers/index.tsx` splits providers into **Outer** (do not depend on the Router: Helmet, Tooltip, QueryClient, Progress) and **Inner** (must live inside `BrowserRouter`/`NuqsAdapter`). Providers are composed via `ComposeProviders([...])` in `src/app/providers/wrappers/compose-providers.tsx` to avoid provider-hell nesting.
5. `src/app/router/index.tsx` mounts routes inside `AppLayout` (`src/app/layouts/app.layout.tsx`), with a `*` catch-all to `NotFound`.

### Folder layout (source of truth)

```
src/
├── app/                # App composition only: entry, router, providers, layouts
│   ├── index.tsx
│   ├── not-found.tsx
│   ├── layouts/        # Route-level layouts (validate query params here)
│   ├── providers/      # Provider tree + ComposeProviders helper in wrappers/
│   └── router/         # Route table
├── components/
│   ├── ui/             # shadcn-generated base UI (radix-nova style, neutral baseColor, lucide icons)
│   └── env-config-banner.tsx
├── features/           # One folder per domain feature; self-contained
│   └── users/          # Example: {name}/{components,hooks,http,schemas,index.tsx}
├── shared/
│   ├── hooks/          # Cross-feature hooks (e.g. use-mobile)
│   ├── lib/            # axios instance + tanstack-query client (configured singletons)
│   ├── schemas/        # Cross-feature Zod schemas + inferred types
│   └── utils/          # cn(), extension, local-storage helpers
├── styles/globals.css  # Tailwind v4 + theme tokens (shadcn CSS variables)
├── env.ts              # Zod-validated env, exported as `env` (undefined if invalid) + `getEnvValidationMessages()`
└── main.tsx
```

Note: `.cursor/docs/COMPONENT_GUIDELINES.md` references `src/shared/components/{ui,states}` — the current repo actually has `src/components/ui` and no `states/` directory. When creating shared state components (missing-params, session-error, session-loading), the Cursor docs' intended location is `src/shared/components/states/`, but check the repo state before assuming the path. Trust the actual codebase over the doc if they diverge.

### Path alias

`@/*` → `src/*` (configured in `tsconfig.app.json` and `vite.config.ts`). Always prefer `@/…` over long relative paths.

### Data layer

- **HTTP**: single Axios instance in `src/shared/lib/axios.ts` (`api`) with `baseURL = env.VITE_API_URL`. A request interceptor reads `token` and `email` from `window.location.search` and injects them as `token` / `email` headers — this is how the microfrontend picks up credentials from the host URL. A second interceptor adds a random 0-4s delay when `VITE_ENABLE_API_DELAY=true`.
- **Feature HTTP functions** live in `src/features/{name}/http/` and should parse responses with the feature's Zod schema before returning (see `features/users/http/get-users.ts` — note that file creates its own axios instance to hit jsonplaceholder; real endpoints should use the shared `api` instance).
- **Query client**: `src/shared/lib/tanstack-query.ts` — `refetchOnWindowFocus: false`, `retry: false`.

### Env

All env vars are **Vite-prefixed (`VITE_*`)** and validated at startup by Zod in `src/env.ts`. On failure, `env` is `undefined` and `<EnvConfigBanner />` renders a full-width destructive banner with the Zod issue list. Import `env` from `@/env`, never `import.meta.env` directly. Adding a new env var = update the schema in `src/env.ts` + `.env.exemple`.

### Releases

CI-driven semantic-release on `main` (`.github/workflows/release.yaml`). Commit messages must follow Conventional Commits (angular preset). `docs`/`refactor`/`style` all trigger patch releases. `feat` → minor, `fix` → patch, `BREAKING CHANGE` → major. Tag format `v${version}`.

## Mandatory rules (from `.cursor/rules/` and `.cursor/docs/DEVELOPMENT_RULES.md`)

These are enforced as blocking issues in review:

1. **Unique root ID.** Rename `<div id="app"></div>` (and the matching `getElementById("app")` in `src/main.tsx`) to `<div id="{resource-name}-root"></div>` when using this template for a real microfrontend. A generic id collides when multiple microfrontends coexist on one page. The `index.html` id and the `main.tsx` id must match — mismatch is blocking.
2. **Validate every external input** (props, query/URL params, event payloads, API responses). Use guard clauses / early returns; use Zod for non-trivial external data. Query params should typically be validated in the layout (e.g. `AppLayout`) so the rest of the tree can rely on them.
3. **PostHog tracking** is required for user-relevant interactions. Event naming: `{resource}_{action}_{context}` (e.g. `users_refresh_clicked`). **Never** capture PII, tokens, or raw sensitive payloads. PostHog is disabled in `development` (see `posthog-provider-wrapper.tsx`).

## Code conventions

- **Files:** kebab-case. Suffixes: `.page.tsx` (routed pages), `.layout.tsx` (layouts), `.schema.ts` (Zod schemas), `use-*.ts` (hooks), `-state.tsx` (shared state components), `get-*.ts` / `create-*.ts` (HTTP calls).
- **Identifiers:** Components `PascalCase`, variables/functions `camelCase`, types/interfaces `PascalCase`.
- **Exports:** prefer named exports (`export function …`) over default exports.
- **Types:** always type props and non-trivial returns. Use `import type` for type-only imports. `@typescript-eslint/no-explicit-any` is **off** in `eslint.config.js`, but strict mode (`noUnusedLocals`, `noUnusedParameters`, `noFallthroughCasesInSwitch`) is on.
- **Import order:** (1) external packages, (2) `import type` blocks, (3) `@/`-aliased internal imports, (4) relative imports — separated by blank lines.
- **Styling:** Tailwind v4 (loaded via `@tailwindcss/vite`). Use `cn()` from `@/shared/utils/cn` to merge classes; use `cva` for variant-heavy components. shadcn config: `style: radix-nova`, `baseColor: neutral`, icons: `lucide`. shadcn aliases in `components.json`: `components → @/components`, `utils → @/shared/utils/cn`, `ui → @/components/ui`, `lib → @/shared/lib`, `hooks → @/shared/hooks`.
- **Custom hooks** must start with `use*` and should encapsulate TanStack Query logic (see `features/users/hooks/use-item.ts`).

## When adding a new feature

1. Create `src/features/{name}/` with `{name}.page.tsx` + subfolders (`components/`, `hooks/`, `http/`, `schemas/`) as needed.
2. Register the route in `src/app/router/index.tsx` (inside the `AppLayout` route if it needs shared layout).
3. Define Zod schemas co-located in the feature (or in `src/shared/schemas/` if reused across features) and export inferred types via `z.infer`.
4. Parse all API responses with the schema before returning from the HTTP function.
5. Add PostHog capture calls for relevant user interactions, using the `{resource}_{action}_{context}` naming convention.
