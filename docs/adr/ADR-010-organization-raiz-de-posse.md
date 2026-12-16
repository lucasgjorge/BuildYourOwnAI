# ADR-010: Organization como raiz de posse e isolamento multi-tenant

- **Status:** `active`
- **Data:** 2026-09-24
- **Origem:** `.specs/STATE.md` (`AD-010`) · Sucedendo `AD-006`

## Decisão

Tornar `Organization` a raiz de posse do domínio, com query filter global `OwnerId == CurrentUserId`. As entidades `Assistant`, `Document` e `Chunk` são filtradas pela organização; os documentos pertencem à organização e são compartilhados entre suas IAs. A entidade `Gap` mantém `OwnerId` próprio (com `OrganizationId` e `AssistantId` opcionais/nuláveis). Qualquer recurso de outro usuário responde `404`.

## Justificativa

Permite múltiplas IAs especializadas operando sobre a mesma base documental sem duplicar armazenamento nem embeddings, mantendo isolamento estrito entre donos e preparando o modelo para membros/papéis em etapas futuras (`jev-gaps`, doors 1-2).
