# ADR-003: Postgres + pgvector como único datastore

- **Status:** `active`
- **Data:** 2026-09-23
- **Origem:** `.specs/STATE.md` (`AD-003`)

## Decisão

Utilizar PostgreSQL 17 com extensão `pgvector` como único banco de dados para dados relacionais (usuários, organizações, assistentes, documentos, lacunas, sessões de estudo, uso de IA) e vetoriais (`chunks.embedding`).

## Justificativa

Garante atomicidade transacional e joins diretos com o modelo de posse dos dados (multi-tenancy por organização/usuário), mantendo apenas um serviço de banco para operar localmente (`docker-compose.yml`) e em produção.
