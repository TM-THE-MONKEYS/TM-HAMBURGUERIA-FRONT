
# Relatório de bibliotecas, frameworks e dependências
**Projeto:** the-monkeys-burger (`TM-HAMBURGUERIA-FRONT`)  
**Gerado em:** 2026-05-15  
**Fontes:** `package.json`, árvore instalada (`npm ls --depth=0`), varredura estática de `import` em `app/`, `components/`, `lib/`, `hooks/` (excluindo `node_modules` e `.next`).

---

## Visão geral

| Aspecto | Detalhe |
|--------|---------|
| **Framework principal** | **Next.js** 16 com **React** 19 (App Router, RSC onde aplicável) |
| **Linguagem** | TypeScript |
| **Estilo** | Tailwind CSS v4 (`@import "tailwindcss"`), variáveis de tema em `app/globals.css`, `tw-animate-css`, `tailwindcss-animate` |
| **Padrão de UI** | Uso pontual de **Radix Dialog** + stack compatível com **shadcn/ui** (`components.json` aponta estilo *new-york*; pasta `components/ui` não presente no repositório no momento da análise) |
| **APIs backend** | Cliente HTTP próprio (`lib/api/client.ts`) para API pública; **Supabase** para upload/persistência de assets administrativos |

---

## Core framework e runtime

| Biblioteca | Versão instalada | Declaração em `package.json` | Uso no código-fonte |
|------------|------------------|------------------------------|---------------------|
| `next` | 16.0.10 | `16.0.10` | App Router (`app/`), `next/link`, `next/image`, `next/font/google`, rotas `app/api/**`, `next/server`, `next/cache`, metadados |
| `react` | 19.2.0 | `19.2.0` | Componentes cliente e servidor |
| `react-dom` | 19.2.0 | `19.2.0` | Hidratação / DOM |

---

## Estilização e design system

| Biblioteca | Versão instalada | Declaração em `package.json` | Uso no código-fonte |
|------------|------------------|------------------------------|---------------------|
| `tailwindcss` | 4.3.0 | `^4.1.9` | Pipeline Tailwind v4 |
| `@tailwindcss/postcss` | 4.3.0 | `^4.1.9` | Integração PostCSS |
| `postcss` | 8.5.14 | `^8.5` | Build CSS |
| `autoprefixer` | 10.5.0 | `^10.4.20` | Prefixos CSS (via PostCSS) |
| `tailwind-merge` | 2.6.1 | `^2.5.5` | `lib/utils.ts` — mescla de classes sem conflito |
| `clsx` | 2.1.1 | `^2.1.1` | `lib/utils.ts` — composição condicional de classes |
| `tailwindcss-animate` | 1.0.7 | `^1.0.7` | Plugin de animações Tailwind (dependência de tema) |
| `tw-animate-css` | 1.3.3 | `1.3.3` | `app/globals.css` (`@import "tw-animate-css"`) |
| `class-variance-authority` | 0.7.1 | `^0.7.1` | *Não referenciado* em `app/`, `components/`, `lib/`, `hooks/` (típico de componentes shadcn ainda não adicionados) |

---

## UI acessível (Radix) e primitivos satélites

| Biblioteca | Versão instalada | Declaração em `package.json` | Uso no código-fonte |
|------------|------------------|------------------------------|---------------------|
| `@radix-ui/react-dialog` | 1.1.4 | `1.1.4` | `cart-drawer.tsx`, `cardapio-delivery-section.tsx`, `login-modal.tsx` |
| Demais `@radix-ui/react-*` (accordion, alert-dialog, select, tabs, etc.) | Várias (alinhadas ao `package.json`) | Versões fixas no `package.json` | *Sem import direto* no código da aplicação analisado — dependências prováveis de **ecossistema shadcn/cmdk/vaul** ou reservadas para componentes futuros |

---

## Formulários, validação e dados

| Biblioteca | Versão instalada | Declaração em `package.json` | Uso no código-fonte |
|------------|------------------|------------------------------|---------------------|
| `zod` | 3.25.76 | `3.25.76` | `app/api/admin/home-featured/route.ts` — validação de payload |
| `react-hook-form` | 7.75.0 | `^7.60.0` | *Não referenciado* no código analisado |
| `@hookform/resolvers` | 3.10.0 | `^3.10.0` | *Não referenciado* no código analisado |
| `swr` | 2.4.1 | `^2.4.1` | `featured-products-section.tsx`, `admin-produtos-home.tsx` — cache/revalidação de destaques da home |

---

## Ícones e feedback

| Biblioteca | Versão instalada | Declaração em `package.json` | Uso no código-fonte |
|------------|------------------|------------------------------|---------------------|
| `iconoir-react` | 7.11.0 | `latest` | Ícones em header, footer, cardápio, hero, menus institucionais, etc. |
| `lucide-react` | 0.454.0 | `^0.454.0` | Admin (featured rows, hub, ícones de ação) |
| `sonner` | 1.7.4 | `^1.7.4` | Toasts globais (`app/layout.tsx`) e fluxos de carrinho/auth/admin |

---

## Temas, layout e componentes “catálogo”

| Biblioteca | Versão instalada | Declaração em `package.json` | Uso no código-fonte |
|------------|------------------|------------------------------|---------------------|
| `next-themes` | 0.4.6 | `latest` | Apenas `components/theme-provider.tsx` — **wrapper não importado** em `app/layout.tsx` no momento da análise |
| `vaul` | 1.1.2 | `^1.1.2` | *Não referenciado* |
| `cmdk` | 1.0.4 | `1.0.4` | *Não referenciado* |
| `input-otp` | 1.4.1 | `1.4.1` | *Não referenciado* |
| `embla-carousel-react` | 8.5.1 | `8.5.1` | *Não referenciado* |
| `react-day-picker` | 9.8.0 | `9.8.0` | *Não referenciado* |
| `date-fns` | 4.1.0 | `4.1.0` | *Não referenciado* |
| `react-resizable-panels` | 2.1.9 | `^2.1.7` | *Não referenciado* |
| `recharts` | 2.15.4 | `2.15.4` | *Não referenciado* |

---

## Drag-and-drop (admin)

| Biblioteca | Versão instalada | Declaração em `package.json` | Uso no código-fonte |
|------------|------------------|------------------------------|---------------------|
| `@dnd-kit/core` | 6.3.1 | `^6.3.1` | `admin-produtos-home.tsx` — sensores e contexto de arrastar/soltar |
| `@dnd-kit/sortable` | 10.0.0 | `^10.0.0` | Lista ordenável de produtos em destaque |
| `@dnd-kit/utilities` | 3.2.2 | `^3.2.2` | `sortable-featured-row.tsx` — transform CSS |

---

## 3D (Three.js)

| Biblioteca | Versão instalada | Declaração em `package.json` | Uso no código-fonte |
|------------|------------------|------------------------------|---------------------|
| `@react-three/fiber` | 9.6.1 | `latest` | `components/burger-3d.tsx` |
| `@react-three/drei` | 10.7.7 | `latest` | `burger-3d.tsx` — `OrbitControls`, `PerspectiveCamera` |
| `three` | 0.184.0 | `latest` | `burger-3d.tsx` | **Nota:** não foi encontrada importação de `burger-3d`/`Burger3d` em `app/` ou outros componentes analisados — possível código legado ou feature não ligada ao hero atual. |

---

## Backend-as-a-service e analytics

| Biblioteca | Versão instalada | Declaração em `package.json` | Uso no código-fonte |
|------------|------------------|------------------------------|---------------------|
| `@supabase/supabase-js` | 2.105.4 | `^2.105.4` | `app/api/admin/upload-product-image/route.ts`, `lib/home-featured/persistence.ts` — cliente Supabase (storage / persistência) |
| `@vercel/analytics` | 2.0.1 | `latest` | `app/layout.tsx` — `Analytics` |

---

## Módulos Node (sem pacote npm)

| API | Uso |
|-----|-----|
| `crypto` (`createHmac`, `timingSafeEqual`) | `lib/admin-session.ts` — assinatura/verificação de sessão admin |
| `fs` (`promises`), `path` | `lib/home-featured/persistence.ts` — leitura/escrita local quando aplicável |

---

## DevDependencies e ferramentas

| Biblioteca | Versão instalada | Declaração em `package.json` | Propósito |
|------------|------------------|------------------------------|-----------|
| `typescript` | 5.9.3 | `^5.1.0` | Tipagem estática |
| `@types/node` | 22.19.19 | `^22` | Tipos Node |
| `@types/react` | 19.2.14 | `^19` | Tipos React |
| `@types/react-dom` | 19.2.3 | `^19` | Tipos React DOM |
| `@squoosh/cli` | 0.7.3 | `^0.7.3` | Otimização de imagens (CLI) |
| `sharp-cli` | 5.2.0 | `^5.2.0` | Manipulação de imagens via CLI |
| `svgo` | 4.0.1 | `^4.0.0` | Otimização de SVG |

**Observação:** o script `lint` em `package.json` chama `eslint .`, porém **não há `eslint` listado** em `dependencies` / `devDependencies` — o lint pode falhar em ambientes sem ESLint global ou exige ajuste do manifesto.

---

## Análise: obsolescência, duplicação e riscos

1. **Versões `latest` no `package.json`** (`@radix-ui/react-slot`, `@react-three/drei`, `@react-three/fiber`, `iconoir-react`, `next-themes`, `three`, `@vercel/analytics`): reduzem reprodutibilidade de builds; o lockfile / `npm ls` fixa o que está instalado hoje, mas outro clone pode divergir no tempo.
2. **Possível árvore híbrida:** coexistem `pnpm-lock.yaml` e `package-lock.json`. Recomenda-se **um gerenciador oficial** (pnpm *ou* npm) e um único lockfile versionado para evitar drift.
3. **Pacotes “shadcn” sem uso direto:** grande parte de Radix + `cmdk`, `vaul`, `recharts`, `date-fns`, `react-hook-form`, `embla-carousel-react`, etc. **não aparecem em imports** do código atual — comuns após scaffold shadcn ou remoção da pasta `components/ui`. Vale auditoria para **remover** o que não for necessário (menor superfície e install mais rápido) ou **readicionar** componentes que os utilizam.
4. **`@emnapi/runtime` apareceu como extraneous** em `npm ls` — indica dependência órfã ou resíduo de instalação; revisar com `npm prune` ou reinstalação limpa após alinhar o lockfile.
5. **Stack 3D:** `@react-three/*` e `three` pesam no bundle; se `burger-3d` não for usado na UI, considerar remoção ou import dinâmico apenas onde for exibido.
6. **Ícones duplicados conceitualmente:** `iconoir-react` e `lucide-react` — não é erro, mas aumenta bundle; padronizar em um set reduz manutenção.

---

## Resumo das bibliotecas efetivamente acionadas no código (import)

`next`, `react`, `react-dom` (implícito), `sonner`, `swr`, `zod`, `@radix-ui/react-dialog`, `@supabase/supabase-js`, `@vercel/analytics/next`, `@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities`, `lucide-react`, `iconoir-react`, `clsx`, `tailwind-merge`, `next-themes` (arquivo presente, uso de layout não confirmado), `@react-three/fiber`, `@react-three/drei`, `three` (módulo `burger-3d`).

---

*Documento gerado conforme regra do agente extrator de dependências (análise estática + `package.json`).*
