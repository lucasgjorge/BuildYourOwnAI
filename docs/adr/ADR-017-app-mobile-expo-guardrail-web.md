# ADR-017: App mobile Expo seguindo o desenho da web como guardrail

- **Status:** `active`
- **Data:** 2026-11-26
- **Origem:** `.specs/STATE.md` (`AD-017`)

## Decisão

Construir o app mobile em `src/mobile` (React Native + Expo SDK 58 + Expo Router + TanStack Query + Jest/`jest-expo`) seguindo a mesma organização e identidade visual da web (`features/<area>/` + `shared/`, cliente HTTP único, tokens de `src/web/src/index.css` espelhados em `src/mobile/src/shared/theme.ts`). Sem pacote compartilhado de código entre web e mobile: tipos e cliente são espelhados com comentário `// Mirrors`.

## Justificativa

Mantém consistência funcional e visual entre web e mobile sem acoplar os builds de Vite e Expo (`mobile-app`, doors 1, 3, 4, 5). Mudanças em contratos da API exigem atualização nos dois clientes.
