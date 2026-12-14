# ADR-005: Embeddings de 1536 dimensões com índice HNSW cosine

- **Status:** `active`
- **Data:** 2026-09-23
- **Origem:** `.specs/STATE.md` (`AD-005`)

## Decisão

Fixar a coluna vetorial `chunks.embedding` em `vector(1536)` (compatível com `text-embedding-3-small`) e utilizar índice HNSW com operador de distância de cosseno (`vector_cosine_ops`).

## Justificativa

Padroniza a dimensão do índice vetorial no banco; uma eventual troca para modelo de embedding de outra dimensão exigirá migration de schema e reprocessamento de todos os chunks existentes.
