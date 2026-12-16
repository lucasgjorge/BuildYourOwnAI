# Spec 05 — Modo Estudar (Simulado com Gabarito e Trecho de Origem)

- **Origem:** [`.specs/features/study-mode/checks.md`](../../.specs/features/study-mode/checks.md)
- **BDD:** [`08-estudar.feature`](../../tests/BuildYourOwnAI.Api.Tests/BDD/08-estudar.feature)

## História de Usuário

Como estudante ou profissional, quero gerar simulados de múltipla escolha a partir dos documentos selecionados da minha organização e ver a explicação com o trecho original ao responder, para fixar o conteúdo.

## Critérios de Aceite

- **Criar sessão (`POST /api/organizations/{id}/study-sessions`):**
  - Aceita `questionCount` (`5`, `10` ou `20`; outros valores retornam `400`) e `documentIds` opcional (não vazio quando informado).
  - Amostra trechos sem repetição apenas dos documentos escolhidos (ou de todos da organização), limitando ao total de chunks disponíveis; organização sem documentos retorna `422`; organização/documento alheio retorna `404`.
  - Embaralha as 4 alternativas mantendo a correta e **nunca** expõe `correctOption`, `explanation` ou `source` na resposta de criação (`201`).
  - Descarta itens malformados do modelo e retorna `502` sem salvar se o modelo falhar ou nenhum item válido restar.
  - Compartilha o rate limit de 20 chamadas/minuto com as rotas de pergunta.
- **Responder questão (`POST /api/study-sessions/{sessionId}/questions/{questionId}/answer`):**
  - Valida `option` entre `0` e `3` (`400` fora da faixa).
  - Retorna `200` com `correct`, `chosenOption`, `correctOption`, `explanation` e `source { documentId, fileName, chunkIndex }`.
  - Impede segunda resposta à mesma questão (`409`), inclusive sob concorrência simultânea (`UPDATE` condicional).
  - Nunca registra perguntas, alternativas, explicações ou trechos nos logs.
- **Aba Estudar (`src/web`):**
  - Exibe abas *Conversa*, *Estudar* e *Base*; permite selecionar documentos e quantidade (5/10/20); mostra progresso *"Pergunta X de Y"*; ao errar, destaca certa/errada e abre automaticamente a *"Prévia do trecho"* na origem; ao concluir, mostra pontuação e botão *"Estudar de novo"*.

## Comandos de Prova

```powershell
dotnet test tests/BuildYourOwnAI.Api.Tests --filter "FullyQualifiedName~StudySessionsTests|FullyQualifiedName~StudyAnswerTests"
npm --prefix src/web run test -- -t "study"
```
