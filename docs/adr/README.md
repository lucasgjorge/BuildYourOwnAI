# Architecture Decision Records (ADRs)

Decisões arquiteturais do **BuildYourOwnAI** migradas de [`.specs/STATE.md`](../../.specs/STATE.md) (mantido como histórico do fluxo `tlc-spec-lean`), numeradas conforme a estrutura do bootcamp.

| ADR | Decisão | Status | Data |
| --- | --- | --- | --- |
| [ADR-001](ADR-001-monorepo-mesma-origem.md) | Monorepo .NET 10 + React/Vite servido pela API na mesma origem | `active` | 2026-09-23 |
| [ADR-002](ADR-002-backend-vertical-slice.md) | Backend em Vertical Slice (`Features/<Area>/<UseCase>.cs`) sem MediatR/repositório | `active` | 2026-09-23 |
| [ADR-003](ADR-003-postgres-pgvector-datastore-unico.md) | Postgres 17 + pgvector como único datastore (relacional e vetorial) | `active` | 2026-09-23 |
| [ADR-004](ADR-004-abstracao-ia-microsoft-extensions-ai.md) | Provedor de IA atrás de `Microsoft.Extensions.AI` (`IChatClient`, `IEmbeddingGenerator`) | `active` | 2026-09-23 |
| [ADR-005](ADR-005-embeddings-1536-hnsw-cosine.md) | Embeddings de 1536 dimensões (`text-embedding-3-small`) com índice HNSW cosine | `active` | 2026-09-23 |
| [ADR-006](ADR-006-isolamento-usuario-query-filter-assistant.md) | Isolamento por usuário via query filter em `Assistant` (404 para terceiros) | `superseded by ADR-010` | 2026-09-23 |
| [ADR-007](ADR-007-erros-http-problem-details.md) | Erros HTTP sempre como Problem Details (RFC 9457) | `active` | 2026-09-23 |
| [ADR-008](ADR-008-ingestao-sincrona-atomica-10mb.md) | Ingestão de documentos síncrona e atômica (1 transação), limite de 10 MB | `active` | 2026-09-23 |
| [ADR-009](ADR-009-auth-identity-cookie-httponly.md) | Autenticação web com ASP.NET Core Identity e cookie HttpOnly `SameSite=Strict` | `active` | 2026-09-23 |
| [ADR-010](ADR-010-organization-raiz-de-posse.md) | `Organization` como raiz de posse e isolamento multi-tenant | `active` | 2026-09-24 |
| [ADR-011](ADR-011-segundo-chatclient-router-openrouter.md) | Segundo `IChatClient` keyed `"router"` via OpenRouter para roteamento | `superseded by ADR-012` | 2026-09-24 |
| [ADR-012](ADR-012-roteador-primitiva-choice-openrouter.md) | Roteamento com primitiva `"choice"` (`jev-latest`) via OpenRouter e limiar 0.6 | `active` | 2026-09-24 |
| [ADR-013](ADR-013-nomenclatura-escolha-automatica-routing.md) | Nomenclatura de produto "escolha automática" na UI e `Routing` no código | `active` | 2026-09-24 |
| [ADR-014](ADR-014-cadastro-proprio-fullname-auth-me.md) | Cadastro próprio (`POST /api/auth/register`) exigindo `fullName` e sessão via `GET /api/auth/me` | `active` | 2026-09-24 |
| [ADR-015](ADR-015-contexto-turno-anterior-roteamento.md) | Contexto do turno anterior (`previous`) na escolha automática e busca | `active` | 2026-09-25 |
| [ADR-016](ADR-016-auth-mobile-bearer-secure-store.md) | Autenticação do app mobile via Bearer do Identity armazenado no `expo-secure-store` | `active` | 2026-11-26 |
| [ADR-017](ADR-017-app-mobile-expo-guardrail-web.md) | App mobile em `src/mobile` (Expo + Expo Router) espelhando o desenho da web | `active` | 2026-11-26 |
| [ADR-018](ADR-018-design-system-tailwind-tokens.md) | Design System próprio com tokens Tailwind CSS v4 (`index.css`) espelhados no mobile (`theme.ts`) | `active` | 2026-12-10 |
