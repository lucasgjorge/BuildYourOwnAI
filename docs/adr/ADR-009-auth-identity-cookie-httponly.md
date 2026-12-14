# ADR-009: Autenticação web com ASP.NET Core Identity e cookie HttpOnly

- **Status:** `active`
- **Data:** 2026-09-23
- **Origem:** `.specs/STATE.md` (`AD-009`)

## Decisão

Autenticar usuários da aplicação web com ASP.NET Core Identity (`MapIdentityApi`, `useCookies=true`), emitindo cookie de sessão `HttpOnly`, `Secure` e `SameSite=Strict`, retornando `401`/`403` (nunca `302`) em chamadas sem sessão ou sem permissão.

## Justificativa

Evita armazenar tokens sensíveis em `localStorage`/`sessionStorage` no browser (mitigando XSS), dispensa implementação manual de sessão e permanece migrável para um provedor de identidade externo no futuro.
