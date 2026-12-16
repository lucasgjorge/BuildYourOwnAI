# Diário Agêntico — Checkpoint 01

- **Data:** 2026-12-10
- **Foco:** Alinhar o repositório **BuildYourOwnAI** ao esqueleto combinado do bootcamp (Slide 70), preservando todo o trabalho pré-existente em `.specs/` e `docs/PRD.md`.

## 1. O que o agente executou

1. **Inspeção do repositório existente:** leitura de `AGENTS.md`, `README.md`, `docs/PRD.md`, `.specs/STATE.md`, `.specs/features/*/checks.md`, `.claude/agents/architecture-guardian.md`, `Program.cs`, `src/web/src/index.css` e `tests/BuildYourOwnAI.Api.Tests/BDD/`.
2. **Migração não-destrutiva de governança e especificações:**
   - Criada a pasta `docs/adr/` com os ADRs numerados `ADR-001` a `ADR-017` migrados de `.specs/STATE.md`, além do `ADR-018` documentando o Design System próprio com tokens Tailwind CSS v4.
   - Criada a pasta `docs/specs/` consolidando os critérios de aceite de todas as features (`.specs/features/*/checks.md`) com matriz de rastreabilidade para BDD e testes automatizados.
3. **Documentação de Produto:** criada `docs/produto/` com `lean-canvas.md`, `ai-canvas.md`, `hipotese.md`, `discovery.md` (com MoSCoW) e `PRD.md` (visão dos 6 pilares).
4. **Arquitetura, Protótipo, Evals e Pitch:** criadas as pastas `architecture/` (modelo LikeC4 C1 e C2 condizente com `src/` e `docker-compose.yml`), `prototype/` (telas HTML puras navegáveis do fluxo principal), `evals/` (15 casos comuns, difíceis e adversariais + runner `run_evals.mjs`) e `docs/pitch/` (`pitch.md` em Marp e `roteiro-demo.md`).
5. **CI:** criado `.github/workflows/ci.yml` executando testes da API (Postgres/Testcontainers), Web, Mobile e o script de `/evals/` (depois unificado em `.github/workflows/tests.yml`).

## 2. Onde o agente errou / pontos de atenção encontrados na inspeção

- **Desatualização documental encontrada no estado original:** `.specs/STATE.md` indicava `admin-usage` como "aguardando aprovação", mas o código real em `src/BuildYourOwnAI.Api/Features/Admin/`, `Features/Usage/` e `tests/BuildYourOwnAI.Api.Tests/Features/AdminUsageTests.cs` já estava implementado. O agente identificou essa divergência inspecionando `src/` antes de gerar a arquitetura C2 e as specs.
- **Regra de nomenclatura (`ADR-013`):** um check antigo em `.specs/features/source-preview/checks.md` proibia referências ao antigo codinome fora de `jev-latest` e do histórico `.specs/`. O agente ajustou `docs/specs/` e os artefatos novos para usar **"escolha automática"** / **`Routing`**, preservando a citação histórica apenas nos ADRs correspondentes (`ADR-011`..`ADR-013`).
- **Acesso ao terminal no Windows:** comando em PowerShell 5.1 falhou inicialmente ao usar `&&` em vez de `;`, sendo corrigido na chamada seguinte.

## 3. Intervenções do POD (Human-in-the-loop)

- Definição explícita do usuário para **não descartar** `.specs/` nem `docs/PRD.md`, migrando os ADs e critérios de aceite para a estrutura padrão do bootcamp.
- *Pendências para preenchimento humano do POD:* definir nomes dos integrantes e papéis no `README.md`, conduzir entrevistas de discovery em `docs/produto/discovery.md`, realizar o deploy em URL pública e criar a tag `checkpoint-01` após revisão via PR.
