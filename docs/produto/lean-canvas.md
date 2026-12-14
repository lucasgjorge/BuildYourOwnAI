# Lean Canvas — BuildYourOwnAI

Baseado no [PRD do produto](../PRD.md) e alinhado ao modelo de 9 blocos do bootcamp. Campos comerciais dependentes de validação de campo com usuários estão sinalizados para preenchimento do POD durante o *discovery*.

| Bloco | Conteúdo |
| --- | --- |
| **1. Problema** | 1. Montar um fluxo RAG do zero (extração, chunking, embeddings, pgvector, prompt) exige programação e integração complexa.<br>2. Colar trechos em chats genéricos perde o contexto, mistura assuntos e não cita a fonte.<br>3. Perguntas que a IA não sabe responder passam despercebidas sem retroalimentar a base. |
| **Alternativas existentes** | Construir pipeline próprio com SDKs de LLM + banco vetorial, ou copiar e colar documentos manualmente em chats genéricos. |
| **2. Segmentos de clientes** | - **Profissional independente** (ex.: consultor com manuais de processo).<br>- **Pequena equipe** (ex.: políticas de RH, runbooks internos).<br>- **Estudante** (ex.: apostilas e PDFs de curso via aba Estudar).<br>*(Primeiros adeptos: equipes pequenas e estudantes com acervo em PDF/TXT/MD.)* |
| **3. Proposta única de valor** | Crie suas próprias IAs sobre seus documentos em minutos — com escolha automática de qual IA responde, citação exata da fonte, fechamento de lacunas e modo estudo. |
| **4. Solução** | - **Organizações com documentos compartilhados** (PDF, TXT, MD com deduplicação).<br>- **Múltiplas IAs especializadas** com instruções e descrição *"Quando usar"*.<br>- **Escolha automática** (roteamento + retorno para `clarify` ou `noMatch`).<br>- **Prévia do trecho citado** ao lado da resposta.<br>- **Caixa de Lacunas** (pergunta sem resposta vira documento da organização).<br>- **Modo Estudar** (questões de múltipla escolha com explicação e trecho de origem). |
| **5. Canais** | Aplicação Web (SPA servido pela API), App Mobile (Expo/React Native em construção) e acesso direto via URL pública do MVP. *(Canais de aquisição a validar no discovery do POD.)* |
| **6. Fluxo de receitas** | *Etapa 4 do Roadmap (`docs/PRD.md`):* planos por assinatura, quotas de uso (perguntas e armazenamento) e cobrança baseada em consumo de tokens (`ai_usage` já instrumentado). *(Precificação em aberto antes do go-live.)* |
| **7. Estrutura de custos** | - Chamadas à OpenAI (`text-embedding-3-small`, `gpt-4.1-mini`).<br>- Chamadas à OpenRouter (`jev-latest` para escolha automática).<br>- Hospedagem da API .NET 10 + PostgreSQL 17 (`pgvector`).<br>*Controles ativos:* rate limit de 20 chamadas/min por usuário, limite de 10 MB por arquivo e rastreamento em `ai_usage`. |
| **8. Métricas-chave** | - ≥ 60% dos usuários chegam à primeira pergunta respondida após o cadastro.<br>- ≥ 90% das perguntas em IAs com documentos retornam ao menos 1 fonte.<br>- < 2% de uploads com erro `5xx`.<br>- Tempo de upload de PDF de 1 MB < 15 s (p95).<br>- Taxa de acerto no conjunto `/evals/`. |
| **9. Vantagem injusta** | Ciclo fechado de aprendizado organizacional: **Escolha automática + Prévia da fonte + Lacunas que viram conhecimento novo** em um único repositório multi-tenant isolado, sem depender de engenharia do cliente. |
