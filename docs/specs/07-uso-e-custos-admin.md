# Spec 07 — Registro de Uso, Custos e Painel Administrativo

- **Origem:** [`.specs/features/admin-usage/checks.md`](../../.specs/features/admin-usage/checks.md) e código em `src/BuildYourOwnAI.Api/Features/Admin/`, `Features/Usage/`, `Common/UsageRecorder.cs`

## História de Usuário

Como administrador da plataforma, quero acompanhar o volume de chamadas, ações, tokens consumidos e custo estimado por usuário e por modo de uso, para ter visibilidade financeira e operacional sem expor conteúdo dos usuários.

## Critérios de Aceite

- **Registro de Uso (`UsageRecordingTests`, `UsageSchemaTests`, `ConversationUsageTests`):**
  - Toda chamada bem-sucedida de IA grava em `ai_usage` com `correlation_id` (lido de `X-Correlation-ID` ou gerado como GUID), `mode` (`ask`, `routing`, `upload`, `gap`, `study`), `operation` (`chat`, `embedding`, `choice`), `model`, tokens de entrada/saída e `cost_usd` (calculado via `AI:Pricing` ou `null` se sem preço).
  - Chamadas que falham não gravam linha; falha ao gravar uso loga `Warning` sem falhar a requisição do usuário; nunca grava conteúdo de texto ou segredo em `ai_usage` ou logs.
  - Endpoint de uso da conversa (`GetConversationUsage`) retorna consumo da conversa para o usuário autenticado.
- **Papel Admin e Relatório (`AdminRoleTests`, `AdminUsageTests`):**
  - Startup garante papel `Admin` em `AspNetRoles`, concede a `Admin:Emails` e à conta `DevSeed:AdminEmail` apenas em `Development`; `GET /api/auth/me` expõe `isAdmin`.
  - `GET /api/admin/usage` responde `401` sem sessão, `403` sem papel `Admin`, `400` para período inválido (`from > to`, data inválida ou intervalo > 366 dias) e `200` com `from`, `to` (padrão últimos 30 dias), `since`, `totals` (incluindo `unpricedCalls`), `byUser` (ordenado por custo desc, depois tokens desc) e `byMode` (todos os 5 modos ordenados por `actions` desc).

## Comandos de Prova

```powershell
dotnet test tests/BuildYourOwnAI.Api.Tests --filter "FullyQualifiedName~UsageRecordingTests|FullyQualifiedName~UsageSchemaTests|FullyQualifiedName~AdminRoleTests|FullyQualifiedName~AdminUsageTests|FullyQualifiedName~ConversationUsageTests"
```
