# AGENTS.md — Repository Guidance

## 1. Stack & System Context

- **Framework:** SvelteKit 2 with Svelte 5 runes.
- **Runtime:** Node.js 22; production uses `@sveltejs/adapter-node`.
- **Language:** TypeScript in strict mode with `checkJs` enabled.
- **Styling:** Tailwind CSS 4 through `@tailwindcss/vite` plus DaisyUI 5.
- **Build:** Vite 8.
- **Deployment:** Vercel uses `@sveltejs/adapter-vercel`; Docker uses `@sveltejs/adapter-node` with a multi-stage, pinned `node:22-alpine` image running as user `node` on port `3000`.
- **Package manager:** npm; `package-lock.json` is authoritative.

## 2. Execution & Quality Gates

Run the smallest relevant checks, and run all applicable checks before reporting a task complete:

```text
npm ci
npm run check
npm test
npm run build
docker build --pull -t svelte-pure-calculator .
```

- Use `npm run dev` for local development.
- Use `npm run preview` only after `npm run build`.
- `npm run check` is the type/component validation gate and must report zero diagnostics.
- The repository currently has no lint, formatter, or end-to-end-test scripts. Do not claim those checks were run.
- Unit and component tests live under `test/` and run with `npm test`.
- CI validates `npm run check`, `npm test`, `npm run build`, and a Docker image smoke test.

## 3. Repository Structure

- `src/routes/`: SvelteKit route pages and layouts.
- `src/lib/components/`: reusable presentation components.
- `src/lib/calculator/`: framework-independent calculator types, reducer, arithmetic, formatting, and the Svelte reactive adapter.
- `src/app.css`: Tailwind and DaisyUI configuration/theme.
- `svelte.config.js`: SvelteKit adapter and compiler configuration; select the Vercel adapter only when `VERCEL` is set.
- `vite.config.ts`: Vite plugins only; keep the SvelteKit adapter in `svelte.config.js`.
- `Dockerfile`: production image definition; keep builder and runtime stages separate.
- `.dockerignore`: excludes dependencies, generated output, VCS data, and environment files.
- `.gitlab-ci.yml`: CI validation and Docker image build.

Use lowercase kebab-case for new utility/module filenames. Use descriptive lowercase names for existing `.svelte` components. Keep SvelteKit route filenames in the required `+*.svelte` form.

## 4. Architecture & Implementation Rules

- Use Svelte 5 `$state`, `$derived`, `$effect`, and `$props` where reactive state is needed; do not introduce legacy Svelte stores without a clear reason.
- Keep business/domain logic framework-independent in TypeScript modules under `src/lib/calculator/`; do not import Svelte, DOM APIs, or `$app/*` into `engine.ts`, `types.ts`, or `formatters.ts`.
- Keep `calculator.svelte.ts` as the only reactive adapter around the pure reducer; route components should dispatch calculator actions through its public methods.
- Keep route components focused on presentation and user interaction. Extract reusable UI into `src/lib/components/`.
- Use immutable state transitions for calculator/domain logic: `calculatorReducer(state, action)` must return new state or the original state without mutating its input.
- Use explicit TypeScript types and discriminated unions for actions/results; avoid `any`, unsafe casts, and untyped errors.
- Keep the calculator’s single main display behavior: render the active expression and current value in one display, not in separate expression/output panels.
- Use SvelteKit `$app/paths` `resolve()` for internal links instead of hard-coded absolute route strings.
- Use DaisyUI component classes and the existing theme in `src/app.css`; do not add ad hoc component-library or inline-style systems.
- Keep API or environment access out of presentation components. Use SvelteKit load/server modules or a dedicated service when such access is introduced.
- Do not add dependencies without explicit confirmation. Prefer existing SvelteKit, TypeScript, Tailwind, and DaisyUI capabilities.

## 5. Configuration & Deployment Constraints

- Preserve `npm ci` compatibility with the lockfile; update `package-lock.json` whenever `package.json` changes.
- Do not weaken the `prepare` script with silent fallbacks.
- Keep Docker base image digests synchronized between builder and runner stages unless there is a documented reason to change them.
- Preserve the conditional Vercel/Node adapter split: Vercel needs `adapter-vercel`, while Docker needs `adapter-node`.
- Keep the runtime image non-root and copy runtime files with appropriate ownership.
- Do not copy `.env` or secret files into images or commits. `.env.example` may contain names and safe defaults only.
- Keep the application listening on `PORT`; Docker exposes port `3000`.
- Treat npm audit findings as release-review items; do not use `npm audit fix --force` without reviewing breaking changes.

## 6. Change Workflow

1. Inspect nearby code and existing patterns before editing.
2. Make the smallest complete change; avoid unrelated cleanup.
3. Run `npm run check` for Svelte/TypeScript changes.
4. Run `npm run build` for production/configuration changes.
5. Run the Docker build when changing deployment files, dependencies, adapters, or build configuration.
6. Report failed or unavailable validation plainly.
