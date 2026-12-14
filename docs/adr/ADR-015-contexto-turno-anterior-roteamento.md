# ADR-015: Contexto do turno anterior na escolha automática e na busca

- **Status:** `active`
- **Data:** 2026-09-25
- **Origem:** `.specs/STATE.md` (`AD-015`)

## Decisão

Aceitar opcionalmente `previous { question, assistantId }` na chamada de escolha automática. O roteador lê a pergunta anterior e qual IA respondeu; a IA selecionada usa a pergunta anterior junto com a atual na busca vetorial e no prompt. Apenas a pergunta atual vira `Gap` quando não há resposta, e o `assistantId` anterior passa pelo filtro de dono (não revela nome de IA de outro usuário).

## Justificativa

Sem o contexto da pergunta anterior, perguntas curtas de acompanhamento (ex.: *"e quantos dias?"*) não tinham contexto suficiente e caíam em pedido de esclarecimento (`clarify`) em vez de serem roteadas corretamente.
