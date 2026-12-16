# Discovery e Priorização MoSCoW do MVP

Registro de discovery com usuários reais e priorização do escopo do MVP (Checkpoint 02 / Checkpoint 03).

## 1. Evidências de Discovery *(preenchimento pelo POD)*

> Nota: conforme registrado em [`docs/PRD.md`](../PRD.md#L22-L23), ainda faltam evidências qualitativas/quantitativas de mercado registradas pelo POD. Preencher abaixo após entrevistas com usuários reais.

| Data | Perfil entrevistado | Dor observada | Alternativa usada hoje | Aprendizado / Ajuste no produto |
| --- | --- | --- | --- | --- |
| *YYYY-MM-DD* | *Ex.: Analista de RH / Estudante* | *A preencher pelo POD* | *A preencher pelo POD* | *A preencher pelo POD* |

## 2. Priorização MoSCoW do MVP

Derivada do roadmap e do escopo definidos em [`docs/PRD.md`](../PRD.md#L45-L77):

### Must have (Obrigatório no MVP — implementado)
- Cadastro e autenticação segura (cookie HttpOnly na web; Bearer token no mobile) com `fullName` e `/api/auth/me`.
- CRUD de Organizações com isolamento estrito por dono (`404` para terceiros).
- Upload de documentos `.pdf`, `.txt`, `.md` até 10 MB com extração de texto, deduplicação SHA-256 e embeddings `vector(1536)` no Postgres + `pgvector`.
- CRUD de IAs dentro da organização com instruções e *"Quando usar esta IA"*.
- Chat com pergunta direta e **Escolha automática** (`answered`, `clarify`, `noMatch`) com contexto do turno anterior.
- **Prévia do trecho citado** com vizinhos ao lado da resposta.
- **Lacunas** (registro automático quando `found=false` ou `noMatch`, resposta que vira documento da organização, ou dispensa).
- **Modo Estudar** (simulado de múltipla escolha com explicação e trecho original).
- Rate limit (20 chamadas/min/usuário), erros em Problem Details e suítes automatizadas de API + Web.

### Should have (Importante / em consolidação)
- Registro de uso, tokens e custo (`ai_usage`) + painel administrativo `/admin/usage`.
- Conclusão das telas pendentes do app mobile (`src/mobile`: prévia de trecho e fechamento de lacunas).
- Deploy contínuo em URL pública e pipeline CI verde com `/evals/`.

### Could have (Desejável pós-MVP — Etapas 2 e 3 do PRD)
- Histórico de conversas persistido no servidor e respostas em streaming.
- Ingestão assíncrona em background e suporte a `.docx`, HTML e URLs.
- Publicação externa: link público do chat, widget embutível, integração WhatsApp e API key.

### Won't have (Fora deste ciclo — Etapas 4 e 5 do PRD)
- OCR para PDFs escaneados sem camada de texto.
- Cobrança/pagamentos, planos e quotas comerciais.
- Múltiplos membros/convites e papéis dentro de uma mesma organização.
