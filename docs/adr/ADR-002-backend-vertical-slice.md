# ADR-002: Backend em Vertical Slice sem repositório nem MediatR

- **Status:** `active`
- **Data:** 2026-09-23
- **Origem:** `.specs/STATE.md` (`AD-002`)

## Decisão

Organizar o backend em Vertical Slice Architecture dentro de `src/BuildYourOwnAI.Api/Features/<Area>/<UseCase>.cs` (um caso de uso por arquivo, reunindo mapeamento do endpoint, DTOs de request/response e handler). Usar `AppDbContext` diretamente no handler, sem camada de repositório nem MediatR. Lógica reutilizada por 2 ou mais slices vai para `Common/` ou `Infrastructure/`.

## Justificativa

Escolha explícita do projeto para reduzir cerimônia por feature, manter alta coesão por caso de uso e facilitar manutenção e revisão com agentes.
