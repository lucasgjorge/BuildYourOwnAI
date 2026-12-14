# Spec 04 — Perfil do Usuário (Nome Completo e `/api/auth/me`)

- **Origem:** [`.specs/features/user-name/checks.md`](../../.specs/features/user-name/checks.md)
- **BDD:** [`01-autenticacao.feature`](../../tests/BuildYourOwnAI.Api.Tests/BDD/01-autenticacao.feature)

## História de Usuário

Como usuário, quero informar meu nome completo no cadastro e vê-lo identificado na barra superior da aplicação, para saber com qual conta estou operando.

## Critérios de Aceite

- `POST /api/auth/register` exige `fullName` (1 a 100 caracteres após trim, gravado em `AspNetUsers.full_name`); vazio/ausente ou > 100 caracteres retorna `400` com `errors.fullName`; e-mail duplicado, senha fraca ou e-mail inválido retornam `400` com códigos do Identity.
- `GET /api/auth/me` retorna `200` com `{ email, fullName, isAdmin }` (`fullName` `null` quando conta antiga não tem nome); sem sessão retorna `401`.
- A conta seed de desenvolvimento (`DevSeed:AdminEmail`) é criada com `full_name = "Administrador"`.
- Logs nunca registram `fullName`.
- Na UI web: `/register` exibe *"Nome completo"* como primeiro campo (`required`, `maxLength=100`); `/login` não exibe o campo; barra superior (`aria-label="Usuário logado"`) mostra `fullName` ou faz fallback para `email`.

## Comandos de Prova

```powershell
dotnet test tests/BuildYourOwnAI.Api.Tests --filter "FullyQualifiedName~AuthTests|FullyQualifiedName~DevAdminSeedTests|FullyQualifiedName~ObservabilityTests.Register_never_logs_full_name"
npm --prefix src/web run test -- -t "register|top bar|login form"
```
