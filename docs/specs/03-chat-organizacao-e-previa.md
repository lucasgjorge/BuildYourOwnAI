# Spec 03 — Chat da Organização, Página Inicial e Prévia de Fonte

- **Origem:** [`.specs/features/org-chat/checks.md`](../../.specs/features/org-chat/checks.md) e [`.specs/features/source-preview/checks.md`](../../.specs/features/source-preview/checks.md)
- **BDD:** [`05-chat-e-escolha-automatica.feature`](../../tests/BuildYourOwnAI.Api.Tests/BDD/05-chat-e-escolha-automatica.feature), [`06-fontes-e-previa.feature`](../../tests/BuildYourOwnAI.Api.Tests/BDD/06-fontes-e-previa.feature)

## Histórias de Usuário

1. **Chat como tela principal da organização:** Como usuário, quero entrar direto no chat da minha organização com seletor *"Escolha automática"* ou IA fixada e alternar entre as abas Conversa, Estudar e Base.
2. **Prévia do trecho citado:** Como usuário, quero clicar em um trecho citado numa resposta e ver esse trecho destacado entre seus vizinhos ao lado do chat, para conferir a fonte original.
3. **Contexto multi-turno e página inicial:** Como visitante, quero entender na home como o produto funciona em 3 passos, e no chat quero fazer perguntas de acompanhamento mantendo o contexto do turno anterior.

## Critérios de Aceite Principais

- **API de Chat da Organização e Prévia de Chunks:**
  - `POST /api/organizations/{id}/route/ask`: aplica o roteamento apenas às IAs elegíveis da organização `{id}`, compartilha o rate limit de 20 chamadas/minuto e aceita `previous { question, assistantId }` ([ADR-015](../adr/ADR-015-contexto-turno-anterior-roteamento.md)).
  - `GET /api/organizations/{id}/documents/{documentId}/chunks/{index}?around=1`: retorna o trecho `{index}` e seus vizinhos `[index - around .. index + around]` (`around` entre 0 e 2; fora da faixa responde `400`; organização/documento/índice inválido ou alheio responde `404`).
- **UI Web (`chat.test.tsx`, `home.test.tsx`, `styles.test.ts`):**
  - `/organizations` redireciona para a primeira organização (ou exibe *"Crie sua primeira organização"* quando vazia); barra lateral lista organizações, *"Nova organização"*, *"Todas as IAs"* (`/all`) e *"Lacunas (N)"*.
  - Thread exibe respostas com autor, selo *"escolha automática"*, botões *"Perguntar a \<alternativa\>"* (anexando à thread), tratamento de `clarify`, `noMatch`, `found=false` e estados de carregamento/erro (`422`, `429`, `502`) preservando o texto digitado.
  - Prévia do trecho: agrupa fontes por documento, abre o primeiro trecho automaticamente quando `found=true`, marca o trecho selecionado com `aria-current`, sobrepõe em telas estreitas e fixa ao lado (`lg:sticky`) sem rolagem horizontal (`overflow-x-clip`).
  - Página inicial `/` pública explica os 3 passos, mostra exemplos e CTAs conforme sessão.
  - Acessibilidade: `:focus-visible` definido e `@media (prefers-reduced-motion: reduce)` zera animações e transições.

## Comandos de Prova

```powershell
dotnet test tests/BuildYourOwnAI.Api.Tests --filter "FullyQualifiedName~OrganizationRoutingTests|FullyQualifiedName~DocumentChunksTests"
npm --prefix src/web run test -- -t "automatic choice wording|preview|chat|home|styles"
```
