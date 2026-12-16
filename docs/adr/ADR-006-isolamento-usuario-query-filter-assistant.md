# ADR-006: Isolamento por usuário via query filter em Assistant

- **Status:** `superseded by ADR-010`
- **Data:** 2026-09-23
- **Origem:** `.specs/STATE.md` (`AD-006`)

## Decisão

Aplicar query filter global por usuário dono na entidade `Assistant` e responder `404` (nunca `403`) quando um recurso pertence a outro usuário ou não existe.

## Justificativa

Evitar vazamento de dados por esquecimento de cláusula `Where` nos handlers e não revelar a existência de recursos alheios. Esta decisão foi sucedida pelo [ADR-010](ADR-010-organization-raiz-de-posse.md), que elevou `Organization` a raiz de posse.
