# Guia Cursor: Rules, Skills, Subagentes e Cloud Agents

Este documento foi elaborado a partir da documentação oficial do Cursor obtida via **Context7** (ID da biblioteca: `/websites/cursor`), alinhada ao comportamento atual do produto. Links oficiais:

- [Rules](https://cursor.com/docs/rules)
- [Agent Skills](https://cursor.com/docs/skills)
- [Cloud Agent API](https://cursor.com/docs/cloud-agent/api/endpoints)
- [TypeScript SDK (Agent, Cloud, Subagents)](https://cursor.com/docs/sdk/typescript)

---

## 1. Visão geral: o que é cada coisa

| Recurso | O que é | Onde vive | Quando entra no contexto |
|--------|---------|-----------|---------------------------|
| **Project Rules** | Instruções persistentes para o modelo (padrões do repo, estilo, restrições). | `.cursor/rules/` (arquivos `.mdc` ou `.md`) | Conforme frontmatter: sempre, por glob, por relevância (`description`) ou só se você `@` mencionar. |
| **Agent Skills** | Pacotes de “como fazer X” (workflow, persona, checklist) com nome e descrição para descoberta. | `.cursor/skills/<nome>/SKILL.md` (projeto) ou `~/.cursor/skills/` (usuário); também `.agents/skills/` | Carregamento automático conforme escopo; ou **só quando invocada** se `disable-model-invocation: true`. |
| **Subagentes (no SDK)** | Agentes nomeados com prompt próprio que o agente principal pode chamar via ferramenta de agente. | Definidos **no código** ao criar o agente (`Agent.create` → `agents: { ... }`). | Uso programático (SDK/CI), não é um arquivo “subagent.json” no repo por padrão. |
| **Cloud Agent** | Agente que roda **na nuvem** sobre um repositório Git (branch/PR), com API e URL de acompanhamento. | Cursor Cloud + GitHub (repo remoto) | Você dispara na web/API/SDK; trabalha em branch (ex.: `cursor/...`) e pode abrir PR. |

Regra prática: **Rules** = leis do projeto; **Skills** = manuais especializados plugáveis; **Subagente no SDK** = equipe pequena dentro de um script/agente; **Cloud** = tarefa assíncrona no remoto.

---

## 2. Project Rules — como funcionam

### 2.1 Função

Rules guiam o Agent **sempre que fizer sentido** para o contexto: padrões de código, arquitetura, segurança, nomenclatura, o que não pode ser feito no repo.

### 2.2 Estrutura de pastas (exemplo oficial)

```text
.cursor/rules/
  react-patterns.mdc       # Regra com frontmatter (description, globs)
  api-guidelines.md        # Markdown simples
  frontend/
    components.md
```

### 2.3 Formato: frontmatter + Markdown

O Cursor usa metadados YAML no topo do arquivo para decidir **como anexar** a regra:

- **`alwaysApply: true`** — entra em **toda** conversa/sessão relevante (cuidado com tamanho: ocupa contexto sempre).
- **`alwaysApply: false`** + **`globs`** — regra **auto-anexada** quando arquivos que batem com o padrão estão no contexto (ex.: `src/components/**/*.tsx`).
- **`alwaysApply: false`** + **`description`** — o Agent pode **escolher** incluir a regra quando a descrição for relevante à tarefa.
- **Sem `globs` e sem `description`** — a regra **não** entra sozinha; use **menção manual** (`@` arquivo da regra) quando precisar.

Exemplo (auto por glob), conforme docs:

```markdown
---
globs: src/components/**/*.tsx
alwaysApply: false
---

- Use named exports, not default exports
- Keep components under 200 lines...
```

Exemplo (sempre aplicar):

```markdown
---
alwaysApply: true
---

- Nunca modificar arquivos gerados em `dist/` ou `build/`
```

### 2.4 Passo a passo — criar uma Rule

1. Crie a pasta `.cursor/rules/` na raiz do projeto (se não existir).
2. Crie um arquivo `minha-regra.mdc` (recomendado para frontmatter) ou `.md`.
3. No topo, defina YAML com `description`, `alwaysApply` e/ou `globs` conforme o caso.
4. Abaixo, escreva bullets claros e verificáveis (o modelo segue melhor regras acionáveis do que texto vago).
5. Teste: abra um chat no Agent, edite um arquivo que case com `globs` e confira se o comportamento reflete a regra; ou mencione `@.cursor/rules/arquivo.mdc`.

### 2.5 Boas práticas (Rules)

- **Curto e específico** — várias regras pequenas > um monolito.
- **Evite duplicar** o que já está em Skills (Rules = política estável; Skills = procedimento longo).
- **`globs` precisos** — evita injetar regra de React em arquivos Python.
- **Não coloque segredos** em Rules (versionadas no Git).

---

## 3. Agent Skills — como funcionam

### 3.1 Função

Skills ensinam **fluxos** ou **papéis** (ex.: “revisor de PR”, “especialista em deploy”, “Staff Frontend deste repo”). Têm **nome** e **descrição** para o modelo saber *quando* carregar.

### 3.2 Onde o Cursor procura Skills

Segundo a documentação:

- **Projeto:** `.cursor/skills/` e `.agents/skills/`
- **Usuário (global):** `~/.cursor/skills/` e `~/.agents/skills/`
- Pastas podem ser **aninhadas**; o Cursor varre recursivamente por `SKILL.md`.
- Skills em subpastas do monorepo (ex.: `apps/web/.cursor/skills/`) podem ficar **escopadas** ao diretório do pacote (comportamento semelhante a regras por caminho).

Estrutura mínima:

```text
.cursor/skills/
  minha-skill/
    SKILL.md
```

Exemplo aninhado (documentação):

```text
.cursor/skills/
  shipping/land-it/SKILL.md
  debugging/using-datadog-mcp/SKILL.md
```

### 3.3 Frontmatter obrigatório

Toda skill precisa de `name` e `description` no YAML do `SKILL.md`. Exemplo (adaptado dos docs):

```markdown
---
name: api-designer
description: Design RESTful APIs following OpenAPI 3.0. Use when designing endpoints or reviewing contracts.
---

# API Designer

## Instructions
1. ...
```

### 3.4 `disable-model-invocation: true`

Se definido, a skill **não** é puxada automaticamente pelo modelo; funciona como **comando/persona sob demanda** (você escolhe explicitamente a skill na UI ou invoca pelo nome), reduzindo ruído de contexto.

### 3.5 Passo a passo — criar uma Skill

1. Crie `.cursor/skills/<nome-da-skill>/`.
2. Adicione `SKILL.md` com frontmatter (`name`, `description`; opcional `disable-model-invocation: true`).
3. No corpo: objetivo, passos, checklists, exemplos; opcionalmente `reference.md` / `scripts/` na mesma pasta.
4. Commit no repositório para o time inteiro usar a mesma skill de projeto.

### 3.6 Boas práticas (Skills)

- **Descrição rica em gatilhos** (“Use quando…”) — melhora o match quando a invocação é automática.
- **Mantenha o `SKILL.md` enxuto** — detalhes longos em `reference.md`.
- **Skills por domínio** — `frontend-clean-arch`, `backend-fastapi`, `release-checklist`, etc.
- **Subagente “de produto”** no dia a dia do Cursor costuma ser **uma Skill** com `disable-model-invocation: true` + dois chats paralelos (front/back), não um segundo binário.

---

## 4. Subagentes — três significados que as pessoas confundem

### 4.1 Subagentes no **TypeScript SDK** (oficial na doc)

Na API `Agent.create`, você pode definir **subagentes nomeados** inline. Eles são usados pelo agente principal via a ferramenta de agente. Definições inline **sobrescrevem** arquivos com o mesmo nome, se existirem.

Exemplo (documentação):

```typescript
const agent = await Agent.create({
  model: { id: "composer-2" },
  apiKey: process.env.CURSOR_API_KEY!,
  local: { cwd: process.cwd() },
  agents: {
    "code-reviewer": {
      description: "Expert code reviewer for quality and security.",
      prompt: "Review code for bugs, security issues, and proven approaches.",
      model: "inherit",
    },
    "test-writer": {
      description: "Writes tests for code changes.",
      prompt: "Write comprehensive tests for the given code.",
    },
  },
});
```

**Uso:** automações, CI, bots internos, orquestração em código — não substitui Rules/Skills no editor até você integrar o SDK.

### 4.2 “Subagente” = **Skill** no repositório

É o padrão mais comum **dentro do repo**: um `SKILL.md` grande com persona “Staff Frontend”, “Backend Clean Arch”, etc., com `disable-model-invocation: true` para não poluir todo chat.

### 4.3 Paralelismo (dois “subagentes” trabalhando ao mesmo tempo)

O Cursor não magicamente fork dois editores no mesmo chat sem você usar **recursos de paralelismo** da UI (vários agentes em background, múltiplas conversas, etc., conforme sua versão/plano). O padrão seguro:

- Duas **Skills** (front e back) + **dois chats Agent** com escopos de pasta distintos **ou**
- Um chat “pai” que delega tarefas, se sua versão suportar agentes paralelos.

Evite dois agentes editando os **mesmos arquivos** sem coordenação — conflito de merge.

---

## 5. Cloud Agents — como funcionam

### 5.1 Função

Agente rodando em **ambiente cloud** (`env.type: "cloud"`), com repositório remoto, branch (gerada ou fixa), execução de *runs* e URL para acompanhar (ex.: `https://cursor.com/agents?id=...`).

### 5.2 Criar via API (resumo)

- **Endpoint:** `POST https://api.cursor.com/v1/agents`
- **Auth:** Basic com API key (`-u YOUR_API_KEY:` no `curl`).
- Corpo típico inclui `prompt.text`, `model`, `repos[]` com `url` e `startingRef`, opções como `autoGenerateBranch`, `autoCreatePR`, `envVars` (nomes não podem começar com `CURSOR_`).

Referência: [Cloud Agent API — Create an Agent](https://cursor.com/docs/cloud-agent/api/endpoints).

### 5.3 Criar via TypeScript SDK

```typescript
const agent = await Agent.create({
  apiKey: process.env.CURSOR_API_KEY!,
  model: { id: "composer-2" },
  cloud: {
    repos: [{ url: "https://github.com/your-org/your-repo", startingRef: "main" }],
    autoCreatePR: true,
  },
});
```

Variáveis de ambiente podem ser passadas em `cloud.envVars` para builds/testes que precisem de tokens **não** prefixados com `CURSOR_`.

### 5.4 Passo a passo — usar Cloud Agent com eficiência

1. Garanta que o repositório está no GitHub (URL HTTPS) e que a integração Cursor tem permissão.
2. Defina **prompt claro** (escopo, arquivos/pastas, critérios de aceite, o que não fazer).
3. Escolha **branch**: fixa ou `autoGenerateBranch: true` para branch tipo `cursor/...`.
4. Ative **`autoCreatePR`** se quiser entrega revisável em PR.
5. Acompanhe pela **URL** retornada; revise diff antes de mergear.
6. Para **dois fluxos paralelos** (front/back), use **dois Cloud Agents** em branches diferentes ou prompts que não colidam no mesmo conjunto de arquivos.

### 5.5 Boas práticas (Cloud)

- Prompt com **fronteiras** (“não alterar `pnpm-lock.yaml` sem motivo”, “só `app/` e `components/`”).
- **PRs pequenos** — mais fáceis de revisar que um mega-commit cloud.
- **Segredos** via `envVars` do cloud run, não hardcoded no prompt versionado.

---

## 6. Como combinar tudo neste projeto (sugestão de implementação)

1. **Rules** em `.cursor/rules/`:
   - Uma regra **sempre aplicável** curta (estilo geral, segurança, i18n se houver).
   - Regras por **glob** para `app/**/*.tsx`, `components/**/*.tsx`, etc.

2. **Skills** em `.cursor/skills/`:
   - Já há padrão no repo (ex.: backend FastAPI, frontend React). Mantenha `description` com gatilhos e use `disable-model-invocation: true` para personas “subagente”.

3. **Paralelo front + back**:
   - Dois chats (ou dois Cloud Agents) + skills distintas + **contrato de API** acordado (OpenAPI ou tipos) para reduzir retrabalho.

4. **Automação avançada**:
   - Use o **SDK** com `agents` (subagentes) para pipelines; use **Cloud** para tarefas longas fora da máquina.

---

## 7. Checklist rápido

- [ ] Rules: frontmatter correto (`alwaysApply` / `globs` / `description`)?
- [ ] Rules: texto curto e acionável?
- [ ] Skills: `SKILL.md` com `name` + `description`?
- [ ] Skills grandes: considerar `disable-model-invocation: true`?
- [ ] “Subagente” no editor: skill + invocação explícita ou chat dedicado?
- [ ] Cloud: API key segura, branch/PR definidos, prompt com escopo?

---

## 8. Referências oficiais (Cursor)

| Tema | URL |
|------|-----|
| Rules | https://cursor.com/docs/rules |
| Skills | https://cursor.com/docs/skills |
| Plugins / formato Rules (referência) | https://cursor.com/docs/reference/plugins |
| Cloud Agent API | https://cursor.com/docs/cloud-agent/api/endpoints |
| SDK TypeScript | https://cursor.com/docs/sdk/typescript |

---

*Documento gerado para o repositório **TM-HAMBURGUERIA-FRONT**. Conteúdo técnico alinhado à documentação indexada no Context7 (`/websites/cursor`) na data de elaboração; em caso de divergência, prevalece a documentação em cursor.com.*
