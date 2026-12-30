# CLAUDE.md — web

React 19 + Vite 8 + TypeScript frontend. Read the root `CLAUDE.md` for workspace commands and git rules.

## Styling: Tailwind CSS

- Style with **Tailwind CSS utility classes** only. Don't add new `.css` files, CSS modules, inline `style` objects or CSS-in-JS; the global stylesheet holds only the Tailwind import and theme tokens.
- Colours, spacing, fonts and breakpoints come from the Tailwind theme (`@theme` tokens). No hard-coded magic values like `text-[#3a7bd5]` when a token should exist — add the token instead.
- Compose conditional classes with a small helper (`clsx` + `tailwind-merge`, as `cn()`) instead of string concatenation.
- Expose variants through props (`variant="primary"`, `size="sm"`), not by letting callers pass arbitrary class soup; accept an optional `className` only for layout adjustments.

> Setup status: Tailwind is **not installed yet**. Install it with the Vite plugin (`@tailwindcss/vite`) before writing the first component.

## Architecture: Atomic Design

Components live under `src/components/`, one level per atomic layer:

```
src/
  components/
    atoms/        # smallest building blocks: Button, Input, Label, Icon, Avatar
    molecules/    # small groups of atoms with one purpose: SearchField, FormField, PostMeta
    organisms/    # distinct UI sections: Header, PostCard, CommentList, LoginForm
    templates/    # page layouts with slots, no real data: FeedTemplate, AuthTemplate
  pages/          # templates filled with real data and wired to state/API
```

Rules:

- A layer may only import from **lower** layers: atoms import no components; molecules import atoms; organisms import molecules and atoms; templates import organisms (and below); pages import templates (and below). Never import sideways-up or upwards.
- Atoms and molecules are **presentational**: no data fetching, no global state, no routing. Data and side effects enter at organisms (when self-contained) or pages.
- Templates define layout only and receive content through props/`children`.
- One component per folder, named in PascalCase, colocated with its test:

  ```
  atoms/Button/
    Button.tsx
    Button.test.tsx
    index.ts        # export { Button } from './Button'
  ```

- Use named exports; no default exports for components.
- Type props with an exported `<Name>Props` interface; extend native element props (`ComponentProps<'button'>`) for atoms that wrap HTML elements.
- When unsure of a component's level, pick the lowest level whose rules it satisfies.

## Tests: every component has one

**Every component (atoms through pages) must ship with a test that covers its essential use.** A component without a test is not done.

- Stack: **Vitest** + **React Testing Library** + `@testing-library/user-event` + `@testing-library/jest-dom`, in a `jsdom` environment.
- Test file sits next to the component: `<Name>.test.tsx`.
- Cover at least: it renders with its required props, its main content/role is accessible, and its primary interaction works (e.g. clicking a `Button` calls `onClick`; typing in a `SearchField` reports the value). Add cases for each meaningful variant or state (disabled, loading, error, empty).
- Test behaviour the user sees, not implementation: query by role/label/text (`getByRole('button', { name: /salvar/i })`), never by class name or test-only internals. Use `data-testid` only as a last resort.
- Mocks use `vi.fn()`. Mock the API at the network boundary in page tests, not inside components.
- Snapshot tests don't count as coverage of essential use.

> Setup status: no test runner is installed yet. Add Vitest, Testing Library and jsdom, a `test` script in `package.json`, and include `web` in the root `pnpm test` script.

## Performance: Lighthouse

- Measure the **build**, never `pnpm dev`: the dev server sends megabytes of unminified React, so its LCP, JavaScript and page weight results mean nothing. Run `pnpm web build`, then `pnpm web preview`, and test `http://localhost:4173`.
- Use an incognito window: browser extensions load their own scripts and end up in the report.
- Every `<img>` gets `width` and `height` (the file's 1x size), so the page doesn't shift while it loads. The main image of a page also gets `fetchPriority="high"`.
- Photos are WebP in `public/`, in 1x, 1.5x and 2x (see `src/config/authBanners.ts`).

## Accessibility: WCAG 2.2 AA

The target is **level AA**. `pnpm test:a11y` builds the app and checks it in Chromium with Playwright + axe-core at 320, 768 and 1280px; `pnpm web test:a11y:report` opens the HTML report. First run on a machine: `pnpm web exec playwright install chromium`.

- Tests live in `a11y/*.a11y.ts`. Add every new page to `a11y/screens.ts` so the whole suite covers it.
- Every page sets its own title with `useDocumentTitle` (`src/lib`), and a form submitted with errors moves the focus to the first invalid field (`focusFirstInvalid`).
- Don't silence a failure by disabling a rule; fix the component.
- Automated checks cover only part of WCAG: a passing suite is not proof of conformance.
