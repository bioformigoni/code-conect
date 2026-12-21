# Página de Login — code connect (apps/web)

## Context
O `apps/web` ainda é o scaffold do Vite (App.tsx de exemplo, CSS puro, sem Tailwind, sem testes, sem rotas). Vamos construir a página de Login do layout anexado, seguindo o `apps/web/CLAUDE.md` (Atomic Design, Tailwind só por utilitários + tokens `@theme`, um teste para cada componente). A página de Cadastro virá depois com **o mesmo layout base, outro banner e outro formulário**, então o layout (template) e os blocos do formulário precisam ser reutilizáveis desde já.

Decisões tomadas com o usuário: React Router (`/login`, `/` → `/login`); o submit é só UI + callback (sem API ainda); fonte Prompt via Google Fonts; os elos gigantes do fundo serão um SVG decorativo.

Assets já existentes em `apps/web/public/`: `banner-login.png`, `github.png`, `gmail.png`.

## 1. Setup (commit `build(web): ...`)
- Dependências (`pnpm web add ...`):
  - runtime: `react-router`, `clsx`, `tailwind-merge`
  - dev: `tailwindcss`, `@tailwindcss/vite`, `vitest`, `jsdom`, `@testing-library/react`, `@testing-library/user-event`, `@testing-library/jest-dom`
- `apps/web/vite.config.ts`: adicionar o plugin `tailwindcss()` e o bloco `test` (`environment: 'jsdom'`, `setupFiles: './src/test/setup.ts'`, `css: false`); referência de tipos `/// <reference types="vitest/config" />`.
- `src/test/setup.ts`: `import '@testing-library/jest-dom/vitest'` + `cleanup` após cada teste.
- `apps/web/package.json`: scripts `test: vitest run`, `test:watch: vitest`.
- Raiz `package.json`: `"test": "pnpm --filter api --filter web test"`.
- `index.html`: `lang="pt-BR"`, título "code connect", `<link>` preconnect + Google Fonts **Prompt** (400/500/600).
- `src/index.css` vira só: `@import "tailwindcss";` + `@theme` com tokens extraídos do layout:
  - `--color-page` (~#01080E fundo), `--color-surface` (~#171D1F card), `--color-field` (~#888888 input), `--color-primary` (~#81FE88 verde), `--color-on-primary` (~#132E35 texto do botão), `--color-text` (~#E1E1E1), `--color-text-muted` (~#BCBCBC), `--color-decor` (~#07161B elos do fundo)
  - `--font-sans: "Prompt", system-ui, sans-serif`
  - `@layer base { body { @apply bg-page text-text font-sans } }`
- Remover o scaffold: `App.css`, `src/assets/{hero.png,react.svg,vite.svg}`, `public/icons.svg` (se não usado).
- `src/lib/cn.ts`: `cn(...inputs) = twMerge(clsx(inputs))` (+ teste unitário simples).

## 2. Componentes (Atomic Design, `src/components/`)
Cada um em sua pasta com `<Name>.tsx`, `<Name>.test.tsx`, `index.ts`; named exports; `<Name>Props` exportado; atoms estendem `ComponentProps<'elemento'>`; variantes por props; `className` só para layout.

### atoms
| Componente | Responsabilidade |
|---|---|
| `Heading` | `level` (1–3) → h1/h2/h3, tamanhos do tema |
| `Text` | parágrafo, `variant="body" \| "muted" \| "caption"` |
| `Label` | `<label>` estilizado |
| `Input` | campo cinza (`bg-field`), `invalid` → `aria-invalid` + borda de erro |
| `Checkbox` | checkbox com label próprio ("Lembrar-me"), borda verde no checked |
| `Button` | `variant="primary" \| "ghost"`, `fullWidth`, `icon` opcional à direita (seta) |
| `TextLink` | link estilizado, `variant="underline" \| "accent"`; **polimórfico via prop `as`** (default `'a'`) para receber o `Link` do React Router sem que o atom conheça roteamento |
| `Icon` | SVGs inline: `arrow-right`, `clipboard`, `chain` (elo do logo), `aria-hidden` por padrão |
| `Divider` | linha horizontal com texto central opcional ("ou entre com outras contas") |

### molecules
| Componente | Composição |
|---|---|
| `FormField` | `Label` + `Input` + mensagem de erro (liga `id`/`htmlFor`/`aria-describedby`) — reutilizado no Cadastro (nome, email, senha…) |
| `SocialButton` | botão com `<img>` do provedor + legenda (Github / Gmail) |
| `AuthSwitchPrompt` | `Text` ("Ainda não tem conta?") + `TextLink` accent com `Icon` clipboard; recebe `question`, `linkLabel`, `linkProps` (inclui `as`/`to`) — no Cadastro vira "Já tem conta? Faça seu login!" |

### organisms
| Componente | Responsabilidade |
|---|---|
| `LoginForm` | `Heading` "Login", subtítulo "Boas-vindas! Faça seu login.", `FormField` usuário + senha, linha `Checkbox` Lembrar-me + `TextLink` "Esqueci a senha", `Button` "Login →". Estado local controlado, validação de obrigatórios no submit, `onSubmit({ user, password, remember })` |
| `SocialLogin` | `Divider` + lista de `SocialButton` a partir de `providers: {id, label, iconSrc}[]`, `onSelect(id)` — reutilizável no Cadastro |
| `AuthBanner` | imagem do banner (`src`, `alt`) preenchendo a coluna esquerda com cantos/aspecto do layout — Cadastro passa outro `src` |

### templates
- `AuthTemplate` — **o ponto de reuso**: fundo `bg-page` com dois elos decorativos (`Icon chain`, `text-decor`, absolutos nos cantos sup-esq e inf-dir, `aria-hidden`, `pointer-events-none`), card `bg-surface rounded-3xl` centralizado com grid de 2 colunas (empilha em telas pequenas, banner escondido/reduzido no mobile). Props/slots: `banner: ReactNode`, `children` (form), `footer?: ReactNode` (social + prompt). Sem dados reais.

### pages (`src/pages/`)
- `LoginPage` — `AuthTemplate` com `<AuthBanner src="/banner-login.png" alt="..." />`, `LoginForm` e rodapé (`SocialLogin` com Github/Gmail + `AuthSwitchPrompt` com `as={Link} to="/cadastro"`). `onSubmit`/`onSelect` por ora só guardam um `TODO: integrar com a API` (sem `console.log` solto — usar handler nomeado vazio com comentário).

## 3. Rotas
- `src/App.tsx` → `export function App()` com `createBrowserRouter`/`RouterProvider` (react-router v7): `/login` → `LoginPage`, `/` → `<Navigate to="/login" replace />`. `/cadastro` fica de fora por enquanto (o link existe; será implementado depois).
- `main.tsx` passa a importar `{ App }`.

## 4. Testes (mínimo por componente, sem snapshot, queries por role/label/texto)
- atoms: renderiza; `Button` chama `onClick` e respeita `disabled`; `Input` aceita digitação e expõe `aria-invalid`; `Checkbox` alterna `checked`; `TextLink` renderiza `<a>` e o componente passado em `as`; `Heading` gera o nível certo; `Icon` fica oculto da árvore acessível; `Divider` mostra o texto.
- molecules: `FormField` associa label↔input (`getByLabelText`) e mostra erro; `SocialButton` chama `onClick` com nome acessível "Github"; `AuthSwitchPrompt` mostra pergunta e link.
- organisms: `LoginForm` — digitar usuário/senha, marcar lembrar, clicar "Login" chama `onSubmit` com os valores; submit vazio mostra erros e não chama. `SocialLogin` chama `onSelect('github')`. `AuthBanner` expõe `img` com alt.
- template: `AuthTemplate` renderiza banner, children e footer.
- page: `LoginPage` dentro de `MemoryRouter` mostra o heading "Login", os campos e o link "Crie seu cadastro!" apontando para `/cadastro`.

## 5. Commits (Conventional Commits, escopo `web`)
1. `build(web): add tailwind, vitest and testing library` (+ `build(repo): run web tests in root test script` se separado)
2. `refactor(web): remove vite starter scaffold`
3. `feat(web): add auth atoms and molecules`
4. `feat(web): add auth organisms and template`
5. `feat(web): add login page and routing`

## Verificação
- `pnpm test` (raiz) — roda api + web, todos verdes.
- `pnpm web lint` e `pnpm web build` (o `tsc -b` pega `noUnusedLocals`).
- `pnpm dev:web` e abrir `http://localhost:5173/` → redireciona para `/login`; comparar visualmente com o layout (card, banner, inputs cinza, botão verde, social, elos do fundo, fonte Prompt); testar navegação por teclado (Tab passa por campos, checkbox, links, botões) e responsividade em largura mobile.
