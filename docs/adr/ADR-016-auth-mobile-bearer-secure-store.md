# ADR-016: Autenticação mobile com Bearer Token no expo-secure-store

- **Status:** `active`
- **Data:** 2026-11-26
- **Origem:** `.specs/STATE.md` (`AD-016`)

## Decisão

No aplicativo mobile (`src/mobile`), autenticar usando os tokens Bearer nativos do ASP.NET Core Identity (`POST /api/auth/login` sem `useCookies=true` e `POST /api/auth/refresh`, trafegando `Authorization: Bearer <token>`) armazenados exclusivamente no `expo-secure-store`. O SPA web permanece usando cookie HttpOnly (`ADR-009`).

## Justificativa

O cookie `HttpOnly`/`SameSite=Strict` é voltado ao navegador na mesma origem; o `MapIdentityApi` já emite access/refresh tokens prontos, evitando implementação de JWT customizado (`mobile-app`, door 2).
