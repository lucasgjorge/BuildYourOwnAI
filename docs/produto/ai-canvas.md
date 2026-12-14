# AI Canvas — BuildYourOwnAI

Estratégia de IA do produto em uma página (conforme estrutura do bootcamp).

## 1. Por que IA?

*Qual parte da dor só a IA resolve bem?*

- **Busca semântica e síntese fundamentada (RAG):** responder perguntas em linguagem natural cruzando trechos semanticamente relevantes de múltiplos documentos (PDF, TXT, MD), citando exatamente `documentId` e `chunkIndex` de origem.
- **Escolha automática (Roteamento inteligente):** classificar a intenção da pergunta (com contexto do turno anterior) para selecionar automaticamente qual IA da organização deve responder — ou reconhecer quando nenhuma é adequada (`noMatch` / `clarify`).
- **Geração de simulados (Modo Estudar):** formular questões de múltipla escolha e explicações ancoradas nos trechos reais dos documentos selecionados.

> **Teste do diferencial:** sem IA, o produto não responde perguntas abertas sobre documentos não estruturados, não roteia intenções entre especialistas nem gera questões com explicação contextualizada — a proposta de valor central deixaria de existir.

## 2. Com quais dados?

*O que alimenta a IA e de onde vem?*

| Uso da IA | Dados de entrada | Origem e armazenamento |
| --- | --- | --- |
| **Ingestão / Indexação** | Texto extraído de arquivos `.pdf`, `.txt` e `.md` (até 10 MB), quebrado em chunks de até 1000 chars (overlap 200) | Upload do usuário; chunks e vetores `vector(1536)` salvos no Postgres + `pgvector` vinculados à `Organization` |
| **Pergunta RAG (`ask`)** | Instruções da IA + top-5 chunks por distância de cosseno + pergunta (+ pergunta anterior) | Banco próprio (`chunks` filtrados pela organização do dono) + input do usuário |
| **Escolha automática (`routing`)** | Pergunta (+ turno anterior) + nome, nome da organização e `routingDescription` (*"Quando usar"*) das IAs elegíveis | Cadastro das IAs no Postgres (**nunca** envia instruções internas nem conteúdo de documentos ao roteador) |
| **Fechamento de Lacuna (`gap`)** | Pergunta original + resposta do dono | Transformada em documento `Lacuna - <pergunta>.md` com embedding na organização |
| **Modo Estudar (`study`)** | Chunks amostrados dos documentos escolhidos pelo usuário | Seleção do usuário sobre documentos da própria organização |

## 3. Como medir?

*Como saber se a IA acerta?*

- **Avaliação automatizada (`/evals/`):** suíte com 15 casos (comuns, difíceis e adversariais) executada no CI via `evals/run_evals.mjs`, medindo taxa de acerto em contrato, roteamento e bloqueio de prompt injection / vazamento.
- **Métricas de produto (`docs/PRD.md`):**
  - Respostas com pelo menos uma fonte citada: meta ≥ 90% quando a organização tem documentos.
  - Calibração do limiar de confiança da escolha automática (`AI:Routing:ConfidenceThreshold = 0.6`).
  - Redução de lacunas abertas repetidas (`askCount`) após resposta do dono.
- **Custo e consumo (`ai_usage`):** acompanhamento de chamadas, ações, tokens de entrada/saída e `cost_usd` por modo (`ask`, `routing`, `upload`, `gap`, `study`).

## 4. Quais riscos?

*Erros, viés, privacidade e LGPD.*

| Risco | Mitigação implementada no produto |
| --- | --- |
| **Vazamento entre tenants/usuários** | `Organization` é raiz de posse com query filter global (`ADR-010`); busca vetorial filtra explicitamente `organization_id`; recurso alheio retorna `404`. |
| **Exposição de documentos/instruções ao roteador externo (OpenRouter)** | `IRoutingChoice` envia apenas nome, organização e `routingDescription` (`ADR-012`), validado por teste automatizado (`Router_never_receives_instructions_or_documents`). |
| **Alucinação / resposta sem base nos documentos** | Prompt restringe aos trechos recuperados; flag `found = false` aciona registro de Lacuna em vez de inventar fato; prévia exibe o trecho original ao lado. |
| **Vazamento de PII/conteúdo em logs (LGPD)** | Política rígida e testada (`ObservabilityTests`): logs registram apenas IDs, contagens e latência — nunca documentos, perguntas, respostas, nomes ou chaves. |
| **Exclusão de dados (LGPD)** | Apagar documento, IA ou organização remove fisicamente chunks e embeddings em cascata (`ON DELETE CASCADE`). |
| **Abuso de custo / DoS** | Rate limit de 20 chamadas/minuto por usuário, limite de 10 MB por upload e registro de uso/custo em `ai_usage`. |
