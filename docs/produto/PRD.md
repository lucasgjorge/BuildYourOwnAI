# PRD — BuildYourOwnAI (Visão Consolidada dos 6 Pilares)

> O PRD completo e detalhado do repositório permanece preservado em [`docs/PRD.md`](../PRD.md). Este arquivo resume os **6 pilares** exigidos pelo bootcamp (Aula 01) e aponta para os artefatos detalhados.

## 1. Visão e Objetivo
Construir uma plataforma SaaS onde qualquer usuário cria suas próprias IAs sobre documentos anexados em uma organização, sem precisar programar pipelines de RAG, oferecendo escolha automática de qual IA responde, prévia verificável da fonte, captura de lacunas de conhecimento e modo estudo.

## 2. Público-Alvo
- **Profissional independente:** consultar manuais de processo e documentos próprios.
- **Pequena equipe:** centralizar políticas internas (ex.: RH, Cultura, Tech Team) com citação de origem.
- **Estudante:** estudar apostilas e PDFs de cursos por meio de perguntas e simulados.

## 3. Requisitos Funcionais
Detalhados em [`docs/PRD.md`](../PRD.md#L45-L72) e nas especificações de [`docs/specs/`](../specs/README.md):
- Conta e autenticação (`register` com `fullName`, `login`, `logout`, `/api/auth/me`, Bearer no mobile).
- Organizações e gestão de documentos (`.pdf`, `.txt`, `.md` até 10 MB, deduplicação SHA-256).
- Criação e gestão de IAs com instruções e descrição de roteamento (*"Quando usar"*).
- Pergunta direta (`/api/assistants/{id}/ask`) e escolha automática (`/api/route/ask`, `/api/organizations/{id}/route/ask`).
- Prévia do trecho citado com vizinhos (`/chunks/{index}?around=1`).
- Gestão de Lacunas (`/api/gaps`, responder virando documento ou dispensar).
- Modo Estudar (`/api/organizations/{id}/study-sessions` e correção com trecho de origem).
- Rastreamento de uso/custos (`ai_usage` e `/api/admin/usage`).

## 4. Requisitos Não Funcionais
- **Segurança & Isolamento:** `Organization` como raiz de posse (`ADR-010`), `404` para recurso alheio, segredos fora do Git, zero conteúdo sensível em logs.
- **Privacidade (LGPD):** exclusão física em cascata de chunks e embeddings; roteador nunca recebe instruções nem documentos.
- **Confiabilidade & Performance:** ingestão atômica em 1 transação (`ADR-008`), índice HNSW cosseno (`ADR-005`), upload < 15s (p95 para 1 MB), rate limit de 20 req/min/usuário.
- **Portabilidade & Manutenibilidade:** `IChatClient` / `IEmbeddingGenerator` (`ADR-004`), Vertical Slice (`ADR-002`), Problem Details (`ADR-007`).

## 5. Critérios de Aceite
Todos os critérios de aceite testáveis (Dado/Quando/Então e contratos HTTP/UI) estão organizados por área em [`docs/specs/`](../specs/README.md), com rastreabilidade direta para `.specs/features/` e `tests/BuildYourOwnAI.Api.Tests/BDD/`.

## 6. Métricas de Sucesso
- ≥ 60% dos usuários chegam à primeira pergunta respondida após o cadastro.
- ≥ 90% das perguntas em IAs com documentos retornam pelo menos 1 fonte.
- < 2% de falhas `5xx` em uploads.
- Tempo de upload de PDF de 1 MB < 15 s (p95).
- Taxa de acerto contínua da suíte [`/evals/`](../../evals/README.md) no CI.
