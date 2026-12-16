# ADR-013: Nomenclatura "escolha automática" na UI e Routing no código

- **Status:** `active`
- **Data:** 2026-09-24
- **Origem:** `.specs/STATE.md` (`AD-013`)

## Decisão

Substituir o antigo codinome interno por **"escolha automática"** nos textos de produto/UI e **`Routing`** no código e rotas atuais (`/api/route/ask`, `/api/organizations/{id}/route/ask`, `IRoutingChoice`, `AI:Routing:*`, tokens `--color-route*`). O identificador `jev-latest` permanece apenas como ID do modelo do provedor na configuração. Especificações anteriores (`.specs/features/jev-*`) e a migration `OrganizationsJevGaps` são preservadas como histórico.

## Justificativa

Separar a identidade do produto **BuildYourOwnAI** do nome de um negócio específico (`source-preview`, door 2).
