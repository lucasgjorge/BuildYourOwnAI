# ADR-007: Erros HTTP padronizados em Problem Details (RFC 9457)

- **Status:** `active`
- **Data:** 2026-09-23
- **Origem:** `.specs/STATE.md` (`AD-007`)

## Decisão

Todas as respostas de erro da API (`400`, `401`, `403`, `404`, `409`, `413`, `415`, `422`, `429`, `502`) utilizam `Results.Problem` / `Results.ValidationProblem` (ou equivalentes `TypedResults`) no formato `application/problem+json` (RFC 9457). Falhas de provedores externos de IA retornam `502` sem expor a mensagem bruta da exceção.

## Justificativa

Define um único contrato de erro que os clientes web e mobile conseguem exibir de forma consistente sem vazar detalhes internos.
