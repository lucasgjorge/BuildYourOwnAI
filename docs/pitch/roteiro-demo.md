# Roteiro da Demo ao Vivo (3 minutos)

Baseado no fluxo principal implementado em [`README.md`](../../README.md#L93-L98).

## Pré-requisitos antes de subir ao palco
1. API + Web rodando na URL pública (ou localmente em `http://localhost:5295` para ensaio) com chaves `AI:OpenAI:ApiKey` e `AI:OpenRouter:ApiKey` configuradas.
2. Organização de exemplo populada (ex.: *Nexora* com 2 documentos de políticas/cultura e 2 IAs com *"Quando usar"* preenchido: *RH* e *Tech Team*).
3. **Plano B pronto:** vídeo curto gravado executando exatamente os 4 passos abaixo caso a internet falhe.

## Passo a passo (3 minutos)

| Tempo | Tela / Ação | O que destacar na fala |
| --- | --- | --- |
| **0:00 – 0:40** | Aba **Base** (`/organizations/{id}/knowledge`) | Mostrar que os documentos pertencem à **Organização** e são compartilhados entre múltiplas IAs, cada uma com seu campo *"Quando usar esta IA"*. |
| **0:40 – 1:40** | Aba **Conversa** (`/organizations/{id}`) | Deixar o seletor em **Escolha automática**. Fazer uma pergunta de RH. Mostrar quem respondeu, o selo *escolha automática* e clicar em um **trecho** para abrir a **Prévia do trecho** ao lado com o contexto vizinho destacado. |
| **1:40 – 2:30** | **Lacunas** (`/gaps`) | Fazer uma pergunta que não está nos documentos → mostrar o registro em **Lacunas**. Responder a lacuna uma vez e mostrar que a resposta vira documento da organização e passa a responder no chat. |
| **2:30 – 3:00** | Aba **Estudar** (`/organizations/{id}/study`) | Iniciar um quiz rápido sobre um documento, responder uma alternativa errada e mostrar a correção imediata com a explicação e o trecho original aberto ao lado. |
