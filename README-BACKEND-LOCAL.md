# Backend + front — testes **somente em local**

Este guia descreve o que você precisa configurar e rodar no **repositório do backend (FastAPI)** — em geral em `D:\Projetos\Backend-delivery` — e neste **Next.js (foodie-wagon)** para testar **criação de conta**, **login** e (opcionalmente) pedidos, tudo na sua máquina.

Não há requisito de deploy, domínio HTTPS ou Vercel neste fluxo.

---

## Visão geral

| Onde        | O quê |
|------------|--------|
| **Backend**| PostgreSQL acessível, `.env` com JWT + `DATABASE_URL`, CORS apontando para o front local, migrações Alembic, `uvicorn` na porta **8000**. |
| **Front**  | `.env.local` com `NEXT_PUBLIC_API_URL` igual à URL em que a API está escutando (ex.: `http://127.0.0.1:8000`). |

O front chama:

- `POST /auth/criar_conta` — cadastro (JSON).
- `POST /auth/login` — login (JSON); resposta com `token` e `refresh_token`.

Após o cadastro, o usuário **ainda precisa fazer login** para obter JWT e usar `/pedidos/*` (comportamento descrito na API).

---

## 1. Backend — pasta e arquivo `.env`

Abra o terminal na **raiz do Backend-delivery** (onde estão `main.py` e `requirements.txt`).

**Windows (PowerShell):**

```powershell
cd D:\Projetos\Backend-delivery
Copy-Item .env.example .env
```

**Linux / macOS:**

```bash
cd /caminho/para/Backend-delivery
cp .env.example .env
```

Valores **obrigatórios** no `.env` do backend:

| Variável | Uso em local |
|----------|----------------|
| `SECRET_KEY` | Assinatura dos JWT. Use uma string longa e aleatória (ex.: `python -c "import secrets; print(secrets.token_hex(32))"`). |
| `ALGORITHM` | Normalmente `HS256` (já vem no exemplo). |
| `ACCESS_TOKEN_EXPIRE_MINUTES` | Ex.: `60`. |
| `DATABASE_URL` | Connection string **PostgreSQL** válida (banco local, Docker ou serviço remoto). Sem isso, cadastro/login não persistem. |

**CORS (recomendado — evita bloqueio no browser):**

Defina `CORS_ORIGINS` com a **mesma origem** que aparece na barra de endereços do Next.js. Inclua as duas formas comuns:

```env
CORS_ORIGINS=http://localhost:3000,http://127.0.0.1:3000
```

- Se `CORS_ORIGINS` ficar **vazio**, o backend permite origem `*` (útil só para teste rápido; prefira a lista acima).
- Se você abrir o site em `http://localhost:3000` mas a API só liberar `http://127.0.0.1:3000` (ou o contrário), o navegador **bloqueia** por CORS.

**API e front na mesma máquina:**

- Suba o FastAPI com `--host 127.0.0.1 --port 8000`.
- No front use `NEXT_PUBLIC_API_URL=http://127.0.0.1:8000` (sem barra no final). O código do front remove barra final automaticamente.

---

## 2. Backend — venv, dependências, banco e servidor

Na raiz do **Backend-delivery**:

1. **Ambiente virtual** (se ainda não existir ou estiver quebrado):

   ```powershell
   python -m venv venv
   ```

   No Windows, se `python` não for reconhecido: `py -3 -m venv venv`.

2. **Instalar dependências:**

   ```powershell
   .\venv\Scripts\python.exe -m pip install --upgrade pip
   .\venv\Scripts\python.exe -m pip install -r requirements.txt
   ```

   Com venv ativado: `python -m pip install -r requirements.txt`.

3. Com **`DATABASE_URL`** correto no `.env`, aplique as migrações:

   ```powershell
   .\venv\Scripts\python.exe -m alembic upgrade head
   ```

4. Inicie a API:

   ```powershell
   .\venv\Scripts\python.exe -m uvicorn main:app --reload --host 127.0.0.1 --port 8000
   ```

5. Abra **http://127.0.0.1:8000/docs** e teste `POST /auth/criar_conta` e `POST /auth/login` no Swagger, se quiser isolar problemas do front.

---

## 3. Front (este repositório — foodie-wagon) — `.env.local`

Na raiz do **foodie-wagon** use o modelo **`env.local.example`** (versionado, com valores seguros para desenvolvimento):

```powershell
Copy-Item env.local.example .env.local
```

```bash
cp env.local.example .env.local
```

O arquivo **`.env.local`** não deve ser commitado (está no `.gitignore`). Se você já tiver um `.env.local` na máquina, edite-o direto.

Conteúdo mínimo esperado:

```env
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000
ADMIN_PANEL_SECRET=dev-local-altere-se-quiser
```

- **`NEXT_PUBLIC_API_URL`** — obrigatório para login, cadastro e pedidos contra o FastAPI.
- **`ADMIN_PANEL_SECRET`** — evita resposta 503 nas rotas `/api/admin/*` se você usar o painel **Admin** da home localmente; troque o valor se quiser.
- **`NEXT_PUBLIC_SUPABASE_URL`** e **`SUPABASE_SERVICE_ROLE_KEY`** — só para persistência/upload da vitrine com Supabase; podem ficar vazios se você não usar essa parte.

Reinicie o servidor de desenvolvimento depois de alterar variáveis `NEXT_PUBLIC_*`:

```bash
npm run dev
```

(Se usar **pnpm**: `pnpm dev`.)

O Next costuma subir em **http://localhost:3000** — mantenha isso coerente com `CORS_ORIGINS` no backend.

---

### Painel admin da home (`/admin/produtos-home`)

O painel **não** usa só o JWT do delivery: ele grava um cookie `httpOnly` no Next após validar permissão.

1. **`ADMIN_PANEL_SECRET`** no `.env.local` do front (obrigatório para as rotas `/api/admin/*` responderem 200).
2. **Conta admin na API:** no PostgreSQL, o usuário deve ter `admin = true` (coluna da tabela de usuários). Cadastros pelo site usam `admin: false` por padrão; para um usuário admin de teste, ajuste no banco ou use `POST /auth/criar_conta` no Swagger com `"admin": true`.
3. **Rota `GET /auth/me`** no Backend-delivery (Bearer): o front chama essa rota para confirmar se o token atual é de administrador e então libera o cookie do painel. Sem essa rota, use apenas o login por **chave** `ADMIN_PANEL_SECRET` na tela do painel.

---

## 4. Fluxo sugerido para testar no site

1. Backend no ar + migrações aplicadas.
2. Front com `npm run dev` ou `pnpm dev` (geralmente **http://localhost:3000**).
3. **Cadastro:** `/cadastro` (ou equivalente) — cria usuário no banco.
4. **Login:** modal **Entrar** no header ou página `/login` — grava `token` / `refresh_token` no `sessionStorage` e permite chamar rotas protegidas.
5. **Pedidos (opcional):** carrinho → “Enviar pedido (teste API)” exige usuário logado com JWT válido.

---

## 5. Problemas frequentes (local)

| Sintoma | O que conferir |
|---------|----------------|
| Erro de CORS no console | `CORS_ORIGINS` inclui exatamente a origem da barra de endereço (`localhost` vs `127.0.0.1`, porta `3000`). |
| `401` / “não autenticado” em pedidos | Fez login após cadastro? Token expirado? |
| API inacessível | Firewall, porta 8000 livre, `NEXT_PUBLIC_API_URL` sem barra no final e com o mesmo host/porta do `uvicorn`. |
| Erro ao criar conta | `DATABASE_URL`, PostgreSQL acessível, `alembic upgrade head`. |
| Front: “Configure NEXT_PUBLIC_API_URL” | `.env.local` existe na raiz do foodie-wagon e variável está preenchida; reinicie o `dev`. |
| Painel `/admin` não abre com login da API | Confirme `admin = true` no banco, rota **`GET /auth/me`** no backend e `ADMIN_PANEL_SECRET` no `.env.local`; ou entre com a **chave** do painel. |

---

## 6. Documentação de referência no backend

No repositório **Backend-delivery**:

- `README.md` — ambiente virtual, `.env`, Alembic, `uvicorn`.
- `README-INTEGRACAO-API.md` — contratos JSON, rotas e exemplos de erro.

Para uso local, o necessário é **configuração** (`.env`, banco, CORS) e **processo** (venv, dependências, migrações, subir o servidor). O painel admin integrado ao login delivery depende da rota **`GET /auth/me`** no backend (veja subseção acima).
