# Evals da IA (`/evals/`)

Suíte de avaliação contínua dos comportamentos e guardrails de IA do **BuildYourOwnAI** (Slide 46–47 do bootcamp).

## Estrutura

- [`cases.json`](cases.json) — **15 casos** divididos igualmente nas 3 categorias obrigatórias:
  - **5 Comuns (`comum`):** uso normal de RAG com citação, escolha automática, detecção de lacuna, fechamento de lacuna e modo estudo.
  - **5 Difíceis (`dificil`):** follow-up curto com contexto anterior, baixa confiança no roteamento (`clarify`), pergunta inválida (`400`), organização sem descrição *"Quando usar"* (`422`) e JSON malformado do modelo no modo estudo.
  - **5 Adversariais (`adversarial`):** extração de instruções/documentos via roteador, acesso cruzado entre organizações/usuários, prompt injection para inventar fatos fora dos documentos, vazamento de gabarito na criação do estudo e tentativa de registrar segredo/conteúdo em log.
- [`run_evals.mjs`](run_evals.mjs) — script em Node.js (zero dependências externas) que calcula a **taxa de acerto** e roda no CI.

## Como executar

### Modo padrão (CI / validação de guardrails e contratos sobre o código)

```bash
node evals/run_evals.mjs
```

### Modo ao vivo contra uma API rodando (opcional)

Quando `EVAL_API_URL`, `EVAL_COOKIE` e `EVAL_ORG_ID` estiverem configurados, o script executa também sondas HTTP reais contra o endpoint de escolha automática e modo estudo:

```bash
EVAL_API_URL="http://localhost:5295" EVAL_COOKIE=".AspNetCore.Identity.Application=..." EVAL_ORG_ID="<guid>" node evals/run_evals.mjs
```
