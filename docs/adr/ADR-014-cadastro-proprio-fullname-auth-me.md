# ADR-014: Cadastro próprio com fullName e sessão via GET /api/auth/me

- **Status:** `active`
- **Data:** 2026-09-24
- **Origem:** `.specs/STATE.md` (`AD-014`)

## Decisão

Implementar endpoint próprio `POST /api/auth/register` (`Features/Auth/Register.cs`, com `.WithOrder(-1)` sobrepondo o do `MapIdentityApi`) exigindo `fullName` (1 a 100 caracteres após trim, salvo em `AppUser.FullName`, anulável para contas antigas). Expor os dados do usuário autenticado (`email`, `fullName`, `isAdmin`) em `GET /api/auth/me` em vez de depender apenas de `manage/info`.

## Justificativa

O `MapIdentityApi` padrão não aceita campos customizados no cadastro nem retorna `fullName`/`isAdmin` na sessão; criar uma rota separada `/signup` deixaria a rota `/register` do Identity aberta criando contas sem nome (`user-name`, doors 1-3).
