# ADR-004: Abstração de provedor de IA via Microsoft.Extensions.AI

- **Status:** `active`
- **Data:** 2026-09-23
- **Origem:** `.specs/STATE.md` (`AD-004`)

## Decisão

Desacoplar todos os handlers de `Features/` do SDK específico da OpenAI utilizando exclusivamente as abstrações `IChatClient` e `IEmbeddingGenerator<string, Embedding<float>>` de `Microsoft.Extensions.AI`. O provedor atual (OpenAI) é registrado apenas na camada de DI (`Infrastructure/Ai/`).

## Justificativa

Trocar de provedor ou modelo de IA requer apenas alteração no registro de DI/configuração, além de permitir fakes determinísticos nos testes de integração sem chamadas reais à OpenAI.
