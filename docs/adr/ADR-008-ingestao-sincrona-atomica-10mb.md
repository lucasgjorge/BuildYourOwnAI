# ADR-008: Ingestão de documentos síncrona, atômica e com limite de 10 MB

- **Status:** `active`
- **Data:** 2026-09-23
- **Origem:** `.specs/STATE.md` (`AD-008`)

## Decisão

Realizar extração de texto, chunking (1000 caracteres com overlap de 200), geração de embeddings em lote e persistência de `Document` + `Chunk`s de forma síncrona e atômica dentro de uma única transação no banco, com limite máximo de 10 MB (`10_485_760` bytes) para `.pdf`, `.txt` e `.md` e deduplicação por hash SHA-256 por organização.

## Justificativa

Mantém o MVP simples e sem estados intermediários de processamento; caso o provedor de embeddings falhe, nenhuma linha parcial permanece no banco. Evoluir para processamento assíncrono em background na etapa 2 exigirá coluna de status e worker dedicado.
