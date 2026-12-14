---
marp: true
theme: default
paginate: true
---

<!-- Nota: este arquivo é a fonte única da apresentação (Marp). Exporte para docs/pitch/pitch.pdf com Marp CLI. -->

# BuildYourOwnAI

Construa suas próprias IAs sobre os seus documentos — sem programar RAG

POD: *[Preencher nomes e papéis: PO / Tech Lead / Quality & Ops]*
URL do MVP: *[Preencher URL pública após deploy]*

---

## 1. A dor

- Equipes pequenas, consultores e estudantes têm conhecimento preso em PDFs, políticas de RH e apostilas.
- Colar trechos em chats genéricos **esquece o contexto**, **mistura assuntos** e **não cita a fonte**.
- Montar um RAG próprio exige engenharia, embeddings e banco vetorial.
- E quando a IA não sabe responder? A dúvida some — ninguém fecha a lacuna.

> *[Inserir aqui 1 história real colhida nas entrevistas de discovery.]*

---

## 2. A solução

**BuildYourOwnAI** organiza o conhecimento em **Organizações** com múltiplas IAs especializadas:

1. **Sobe documentos** (PDF, TXT, MD) uma vez para a organização.
2. **Cria IAs** com personalidade e *"Quando usar esta IA"*.
3. **Escolha automática:** o usuário pergunta num único chat e a IA certa responde citando o trecho exato.
4. **Lacunas & Estudar:** perguntas sem resposta viram tarefa do dono; documentos viram simulados de estudo.

*Sem IA, o produto não existe: busca vetorial + roteamento + geração de simulado são o núcleo do valor.*

---

## 3. Demo ao vivo (3 min)

Roteiro detalhado em [`roteiro-demo.md`](roteiro-demo.md):

1. Abrir a organização e mostrar documentos + IAs configuradas na aba **Base**.
2. Perguntar na aba **Conversa** com **Escolha automática** → abrir **Prévia do trecho** ao lado.
3. Simular pergunta fora da base → mostrar registro em **Lacunas** → responder e consultar novamente.
4. Mostrar aba **Estudar** corrigindo uma questão com o trecho de origem.

(Plano B: vídeo gravado da demo caso haja oscilação de rede.)

---

## 4. O negócio

- **Público inicial:** pequenas equipes (RH, suporte, operações), profissionais independentes e estudantes.
- **Modelo de receita:** assinatura por organização + quotas de uso e armazenamento (consumo de tokens e custo já instrumentados em `ai_usage` e `/admin/usage`).
- **Métricas-chave:**
  - ≥ 60% dos usuários chegam à 1ª resposta após cadastro
  - ≥ 90% das respostas com fonte citada
  - < 2% de erro `5xx` em uploads

---

## 5. Making of agêntico

Como o POD governou os agentes (AI-DLC):

- **Harness (`AGENTS.md` + `architecture-guardian.md`):** Vertical Slice (.NET 10), `Organization` como raiz de posse (`404` para terceiros), zero segredos ou conteúdo em logs.
- **Arquitetura como código (`architecture/`):** C1 e C2 em LikeC4 espelhando `Api`, `Web`, `Mobile`, `Postgres + pgvector`, `OpenAI` e `OpenRouter`.
- **Contratos & Evals (`docs/specs/` + `evals/`):** testes de integração com Postgres real (Testcontainers) + Vitest/MSW + suíte de 15 evals (comuns, difíceis e adversariais) no CI.
- **Erro real corrigido pelo POD:** *[Destacar 1 caso de `docs/diario/` onde o agente errou ou divergiu e o POD interveio.]*

---

## 6. Próximos passos

- Concluir telas restantes do **App Mobile** (`src/mobile`: prévia de fonte e fechamento de lacunas).
- Ingestão em background para arquivos maiores e novos formatos (DOCX, URL).
- Canal externo: link público de chat da organização e widget embutível.
- **BuildYourOwnAI: suas IAs, seus documentos, respostas com fonte verificável.**
