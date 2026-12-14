# ADR-001: Monorepo com API .NET 10 e Web SPA na mesma origem

- **Status:** `active`
- **Data:** 2026-09-23
- **Origem:** `.specs/STATE.md` (`AD-001`)

## Decisão

Adotar estrutura de monorepo contendo:
- `src/BuildYourOwnAI.Api` (.NET 10, Minimal APIs)
- `src/web` (React + TypeScript + Vite), cujo build gera os estáticos (`wwwroot`) servidos pela própria API na mesma origem
- `tests/*` para suítes de teste

## Justificativa

Permite um único deploy em produção e mantém API e frontend na mesma origem, viabilizando cookies de sessão `SameSite=Strict` sem necessidade de configurar CORS no navegador.
