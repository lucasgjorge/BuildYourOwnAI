# ADR-012: Roteador com primitiva "choice" via OpenRouter

- **Status:** `active`
- **Data:** 2026-09-24
- **Origem:** `.specs/STATE.md` (`AD-012`) · Sucedendo `AD-011`

## Decisão

Implementar o roteamento automático por meio de uma abstração dedicada (`IRoutingChoice`, originalmente `IJevChoice`) chamando a primitiva `"choice"` da TypeSafe (`jev-latest`) via `POST {base}systemone` na OpenRouter. As opções enviadas são numeradas por posição (`"1".."N"`) mais `"nenhuma"`, e a escolha automática só responde diretamente quando `confidence >= AI:Routing:ConfidenceThreshold` (padrão `0.6`); abaixo disso ou em falha do roteador, aplica-se fallback seguro para `clarify`. O roteador recebe apenas nome, organização e `routingDescription` ("Quando usar esta IA"), nunca instruções nem documentos.

## Justificativa

`jev-latest` não é um modelo de chat convencional: chamadas via `IChatClient` falhavam e derrubavam o roteamento para o fallback (`jev-choice`, doors 1-2).
