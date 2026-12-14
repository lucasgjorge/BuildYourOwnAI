# ADR-011: Segundo IChatClient keyed "router" via OpenRouter

- **Status:** `superseded by ADR-012`
- **Data:** 2026-09-24
- **Origem:** `.specs/STATE.md` (`AD-011`)

## Decisão

Registrar um segundo `IChatClient` keyed `"router"` apontando para OpenRouter (endpoint compatível com OpenAI em `AI:OpenRouter:*`) exclusivo para roteamento, mantendo respostas RAG e embeddings no cliente padrão (`IChatClient` / `IEmbeddingGenerator`).

## Justificativa

Manter os handlers desacoplados atrás das abstrações de `Microsoft.Extensions.AI` (`ADR-004`). Sucedida pelo [ADR-012](ADR-012-roteador-primitiva-choice-openrouter.md) porque o modelo `jev-latest` não utiliza a interface de chat padrão.
