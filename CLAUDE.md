# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

pnpm workspace monorepo (`pnpm-workspace.yaml` → `apps/*`) with two apps:

- `apps/api` — NestJS 12 backend (ESM, Vitest, oxlint, Prettier). It has its own `CLAUDE.md` → `AGENTS.md` with NestJS-specific guidance; read it before working in the API.
- `apps/web` — React 19 + Vite 8 + TypeScript frontend (oxlint).

The two apps are currently scaffolds (sample `AppController`/`AppService`, Vite starter `App.tsx`) with no shared packages and no wiring between them yet.

## Commands

From the repo root (always use pnpm, there is a `pnpm-lock.yaml`):

```bash
pnpm install
pnpm dev            # web (vite) + api (nest --watch) in parallel
pnpm dev:web        # web only
pnpm dev:api        # api only (nest start --watch, PORT defaults to 3000)
pnpm build          # build every workspace package
pnpm lint           # oxlint in every package
pnpm test           # api unit tests (only the api has tests)
pnpm test:a11y      # web accessibility suite (WCAG 2.2 AA), not part of `pnpm test`
pnpm api <script>   # run any api script, e.g. `pnpm api test:e2e`
pnpm web <script>   # run any web script, e.g. `pnpm web preview`
```

API-specific (via `pnpm api ...` or inside `apps/api`):

- `test:e2e` — e2e tests in `test/*.e2e-spec.ts` (separate `vitest.config.e2e.ts`)
- `test:watch`, `test:cov`, `format` (Prettier: single quotes, trailing commas)
- Single test file: `pnpm api exec vitest run src/app.controller.spec.ts`; by name: add `-t "<test name>"`

Web build runs `tsc -b` before `vite build`, so type errors fail the build (`noUnusedLocals`/`noUnusedParameters` are on).

## Conventions that bite

- **API is ESM**: relative imports must end in `.js` (e.g. `import { AppService } from './app.service.js'`), no `__dirname` (use `import.meta.dirname`), mocks use `vi.fn()` not `jest.fn()`. Unit specs live next to code as `*.spec.ts`.
- API lint is type-aware (`oxlint --type-aware`) and `typescript/no-floating-promises` is an error.
- `apps/api/src/app.module.ts` registers `ObserveModule` (NestJS Observe telemetry); it stays inert until `OBSERVE_APP_KEY`/`OBSERVE_APP_SECRET` are set in `.env`. Don't write those keys yourself.
- `.env*` files are git-ignored (except `.env.example`).
- App-specific rules: `apps/api/CLAUDE.md` (REST conventions) and `apps/web/CLAUDE.md` (Atomic Design, Tailwind, a test for every component).

## Web: colours and sizes

The theme lives in `apps/web/src/index.css`. These rules also apply when implementing a Figma design.

**Colours**: no colour values in components (`bg-[#171d1f]`, inline styles). The theme has two layers:

- **Palette** (`@theme`): the colours of the Figma style guide (`graphite`, `petrol`, `highlight`, `offwhite`…). It is the only place in the CSS and components with hex values.
- **Roles** (`@theme inline`): what each colour is for (`page`, `surface`, `primary`, `text`, `danger`…), always pointing to a palette colour with `var()`.

Components use the roles (`bg-surface`, `text-text-muted`), not the palette. For a new colour, reuse a role if one fits; otherwise add a role, and add to the palette only colours that are in the style guide. If the guide has none, use a Tailwind default colour (`danger` is `red-400`).

**Sizes**: use the Tailwind default token closest to the design, even if it is a pixel or two off.

- Don't override or add font sizes (`--text-*`) in the theme, and don't use arbitrary values (`text-[15px]`, `w-[407px]`).
- On a tie between two font sizes, take the smaller one. Figma to token: 12.5px `text-xs`, 15px `text-sm`, 18px `text-lg`, 22px `text-xl`, 26px `text-2xl`, 31px `text-3xl`.
- For spacing and dimensions, use whole steps of the scale: `w-102`, not `w-101.75`.

## Git: Conventional Commits

Every commit in both apps follows [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/):

```
<type>(<scope>): <description>

[optional body]

[optional footer(s)]
```

- **type** (required): `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`.
- **scope** (required when the change is in one app): `api` or `web`. Use `repo` or omit it for workspace-level changes (root config, lockfile, CI). Example: `feat(web): add Button atom`, `fix(api): return 404 for missing post`.
- **description**: imperative mood, lowercase, no trailing period, at most ~72 characters.
- **body**: explain *what* and *why*, not *how*; wrap at 72 characters.
- **Breaking changes**: add `!` after the type/scope (`feat(api)!: rename /post to /posts`) and a `BREAKING CHANGE: <explanation>` footer.
- One logical change per commit; don't mix changes to `api` and `web` unless they belong to the same feature.
