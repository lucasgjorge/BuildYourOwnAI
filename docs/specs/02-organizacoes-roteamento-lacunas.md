# Spec 02 — Organizações, Escolha Automática e Lacunas

- **Origem:** [`.specs/features/jev-gaps/checks.md`](../../.specs/features/jev-gaps/checks.md) e [`.specs/features/jev-choice/checks.md`](../../.specs/features/jev-choice/checks.md) (rotas atuais atualizadas pelo [ADR-013](../adr/ADR-013-nomenclatura-escolha-automatica-routing.md))
- **BDD:** [`02-organizacoes.feature`](../../tests/BuildYourOwnAI.Api.Tests/BDD/02-organizacoes.feature), [`05-chat-e-escolha-automatica.feature`](../../tests/BuildYourOwnAI.Api.Tests/BDD/05-chat-e-escolha-automatica.feature), [`07-lacunas.feature`](../../tests/BuildYourOwnAI.Api.Tests/BDD/07-lacunas.feature)

## Histórias de Usuário

1. **Organizações:** Como usuário, quero agrupar documentos e IAs em organizações, para que múltiplas IAs compartilhem os mesmos documentos sem vazar dados entre organizações.
2. **Escolha automática:** Como usuário, quero enviar uma pergunta sem escolher manualmente a IA, para que o roteador selecione a IA adequada usando apenas nome, organização e descrição *"Quando usar"*.
3. **Lacunas:** Como dono da organização, quero que perguntas não respondidas virem Lacunas agrupadas e ordenadas por frequência, para respondê-las uma vez e transformá-las em conhecimento pesquisável.

## Critérios de Aceite Principais

- **Organizações e Posse (`OrganizationsTests`, `MigrationTests`):**
  - `POST/GET/DELETE /api/organizations`: criação (`name` 1–100 chars, `201`), listagem do próprio usuário com `assistantCount` e `documentCount` (`200`), exclusão em cascata de IAs, documentos, chunks e lacunas (`204`), e `404` para recurso alheio ou inexistente.
  - Documentos pertencem à organização (`POST/GET/DELETE /api/organizations/{id}/documents`) com unicidade `(organization_id, content_sha256)`.
- **Escolha Automática (`RoutingTests`, `RoutingChoiceTests`, `UnconfiguredAiTests`):**
  - Elegíveis são apenas IAs do usuário com `routingDescription` (até 500 chars) não vazia; nenhuma IA elegível retorna `422`.
  - `IRoutingChoice` (`OpenRouterRoutingChoice`, `POST {base}systemone` com primitiva `"choice"`, modelo `jev-latest`) recebe `state` = pergunta e opções `"1".."N"` + `"nenhuma"`, **sem nunca** enviar instruções da IA nem conteúdo de documento.
  - Desfechos:
    - `answered`: escolha `"1".."N"` com `confidence >= AI:Routing:ConfidenceThreshold` (`0.6`) responde pela IA escolhida e traz até 3 `alternatives` ordenadas por probabilidade.
    - `clarify`: `confidence < 0.6` (retorna até 3 candidatas por probabilidade) ou falha/timeout/chave ausente/resposta inválida do roteador (fallback com até 5 IAs por nome).
    - `noMatch`: escolha `"nenhuma"` com confiança `>= 0.6` registra `Gap` aberta sem `organizationId` (na rota global) ou com `organizationId` (na rota da organização).
- **Lacunas (`GapsTests`, `ObservabilityTests`):**
  - Perguntas respondidas com `found = false` no chat direto ou roteado, ou com `kind = "noMatch"`, criam ou incrementam (`askCount`) uma `Gap` aberta agrupada por pergunta normalizada + organização.
  - `GET /api/gaps` lista lacunas abertas do usuário ordenadas por `askCount` decrescente e `lastAskedAt` decrescente.
  - `POST /api/gaps/{id}/answer` gera documento `Lacuna - <60 chars>.md` com embedding na organização, fecha a lacuna (`status = "answered"`) e torna a resposta recuperável no RAG; `POST /api/gaps/{id}/dismiss` fecha como `dismissed` (`204`); ações repetidas em lacuna fechada retornam `409`.

## Comandos de Prova

```powershell
dotnet test tests/BuildYourOwnAI.Api.Tests --filter "FullyQualifiedName~OrganizationsTests|FullyQualifiedName~RoutingTests|FullyQualifiedName~RoutingChoiceTests|FullyQualifiedName~GapsTests|FullyQualifiedName~MigrationTests|FullyQualifiedName~UnconfiguredAiTests"
```
