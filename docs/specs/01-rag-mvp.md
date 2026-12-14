# Spec 01 — RAG MVP (Auth, Assistentes, Documentos, Perguntas e Regras Transversais)

- **Origem:** [`.specs/features/rag-mvp/checks.md`](../../.specs/features/rag-mvp/checks.md)
- **BDD:** [`01-autenticacao.feature`](../../tests/BuildYourOwnAI.Api.Tests/BDD/01-autenticacao.feature), [`03-documentos.feature`](../../tests/BuildYourOwnAI.Api.Tests/BDD/03-documentos.feature), [`04-assistentes.feature`](../../tests/BuildYourOwnAI.Api.Tests/BDD/04-assistentes.feature), [`09-regras-transversais.feature`](../../tests/BuildYourOwnAI.Api.Tests/BDD/09-regras-transversais.feature)

## Histórias de Usuário

1. **Cadastro e sessão:** Como usuário, quero me cadastrar e autenticar com e-mail e senha em cookie HttpOnly seguro, para isolar minhas organizações e IAs.
2. **Assistentes:** Como usuário, quero criar, listar e apagar IAs com nome e instruções personalizadas, para definir diferentes perfis de resposta.
3. **Ingestão de documentos:** Como usuário, quero subir arquivos `.pdf`, `.txt` e `.md` (até 10 MB), para alimentar a base vetorial com deduplicação e validação.
4. **Perguntas RAG:** Como usuário, quero perguntar a uma IA e receber uma resposta baseada nos 5 trechos mais próximos, com rate limit e sem vazar dados entre usuários.

## Critérios de Aceite Principais (Dado / Quando / Então)

- **Autenticação (AC 1–6, C1–C6, C43):**
  - *Dado* e-mail novo e senha válida, *quando* enviar `POST /api/auth/register`, *então* retorna `200`; e-mail duplicado retorna `400` (`errors.DuplicateUserName`).
  - *Dado* credenciais válidas em `POST /api/auth/login?useCookies=true`, *quando* autenticar, *então* grava cookie `HttpOnly`, `Secure`, `SameSite=Strict`; credenciais inválidas retornam `401` sem cookie.
  - *Dado* chamada sem sessão em rota protegida, *quando* acessar `/api/*`, *então* retorna `401` (nunca `302`).
- **Gerenciamento de IAs (AC 7–11, C7–C11):**
  - *Dado* `name` entre 1 e 100 caracteres (após trim) e `instructions` até 4000 caracteres, *quando* criar em `POST /api/assistants`, *então* retorna `201` com `Location`; limites excedidos retornam `400` indexado por campo.
  - *Dado* `{id}` inexistente ou de outro usuário, *quando* consultar, editar ou apagar, *então* retorna `404` problem details.
- **Documentos e Embeddings (AC 12–21, C12–C21, C36–C37, C42):**
  - *Dado* arquivo `.pdf`, `.txt` ou `.md` com até `10_485_760` bytes e texto extraível, *quando* enviar, *então* extrai texto, divide em chunks de até 1000 caracteres (overlap 200), gera embeddings `vector(1536)` em lote com índice `hnsw` (`vector_cosine_ops`) e persiste em transação única (`201`).
  - *Dado* extensão não suportada (`.exe`, `.docx`), *então* `415`; > 10 MB, *então* `413`; sem arquivo/0 bytes, *então* `400`; sem texto extraível, *então* `422`; conteúdo duplicado (SHA-256) na mesma organização, *então* `409`; falha no provedor de embeddings, *então* `502` sem persistir nada.
- **Pergunta RAG e Transversais (AC 22–28, C22–C28, C38–C41):**
  - *Dado* pergunta válida (1–2000 caracteres), *quando* chamar `POST /api/assistants/{id}/ask`, *então* recupera até 5 chunks da organização por distância de cosseno, envia apenas instruções + chunks + pergunta ao `IChatClient` e retorna `answer`, `found` e `sources`.
  - *Dado* mais de 20 chamadas por minuto do mesmo usuário, *quando* enviar a 21ª, *então* retorna `429` problem details; outro usuário continua recebendo `200`.
  - *Dado* qualquer erro na API, *então* responde `application/problem+json`; logs nunca contêm texto de documento, pergunta ou resposta; `Features/` nunca referencia `OpenAI`.

## Comandos de Prova

```powershell
dotnet test tests/BuildYourOwnAI.Api.Tests --filter "FullyQualifiedName~AuthTests|FullyQualifiedName~AssistantsTests|FullyQualifiedName~DocumentsTests|FullyQualifiedName~AskTests|FullyQualifiedName~CrossCuttingTests|FullyQualifiedName~TextChunkerTests"
npm --prefix src/web run test
```
