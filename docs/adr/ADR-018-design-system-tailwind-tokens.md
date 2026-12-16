# ADR-018: Design System baseado em tokens Tailwind CSS v4 (Mesa de Comutação)

- **Status:** `active`
- **Data:** 2026-12-10
- **Origem:** `src/web/src/index.css`, `.claude/agents/architecture-guardian.md`, `src/mobile/src/shared/theme.ts`

## Decisão

Adotar um Design System próprio leve baseado em **Tailwind CSS v4** (`@theme` em `src/web/src/index.css`) com tema claro ("switchboard": `--color-fog`, `--color-surface`, `--color-ink`, `--color-route` em jade `#0e7c66`, `--color-danger`, `--color-success` e 6 cores de faixa `--color-lane-1..6`) e tipografia `Bricolage Grotesque`, `Instrument Sans` e `JetBrains Mono`. No mobile, os mesmos 17 tokens são espelhados e validados por teste automatizado em `src/mobile/src/shared/theme.ts`. Não utilizar bibliotecas de componentes pesadas externas sem novo ADR.

## Justificativa

Mantém o bundle web leve, garante acessibilidade (`:focus-visible` e `@media (prefers-reduced-motion: reduce)` testados) e evita que o agente invente estilos ou cores fora dos tokens definidos no projeto.

## Consequências

- Os agentes devem usar exclusivamente as classes e variáveis CSS definidas em `src/web/src/index.css` (e `theme.ts` no mobile).
- Qualquer adoção futura de biblioteca de UI (como `shadcn/ui` ou MUI) exige novo ADR e atualização do `AGENTS.md`.
