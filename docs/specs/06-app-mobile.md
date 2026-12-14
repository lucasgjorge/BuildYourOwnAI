# Spec 06 — App Mobile (React Native + Expo)

- **Origem:** [`.specs/features/mobile-app/checks.md`](../../.specs/features/mobile-app/checks.md) e [`.specs/features/mobile-app/plan.md`](../../.specs/features/mobile-app/plan.md)
- **Status:** Em construção (autenticação Bearer, lista de organizações e conversa com escolha automática implementadas; ver `plan.md` para itens pendentes).

## História de Usuário

Como usuário, quero acessar minhas organizações, conversar com minhas IAs via escolha automática, consultar trechos citados e fechar lacunas pelo celular com a mesma conta da web.

## Critérios de Aceite

- **API Bearer Auth (`MobileAuthTests`):**
  - `POST /api/auth/login` (sem `useCookies`) retorna `accessToken`, `refreshToken`, `expiresIn` sem `Set-Cookie`; `POST /api/auth/refresh` renova o par; bearer inválido/expirado responde `401`; mantém isolamento por usuário (`404`), rate limit (20/min) e papéis (`403` em `/api/admin/usage`).
- **Cliente Mobile (`src/mobile`):**
  - Tokens salvos exclusivamente no `expo-secure-store` (nunca `AsyncStorage` nem `console.*`); `401` paralelo dispara um único `POST /api/auth/refresh` e repete as requisições; refresh `401` limpa sessão e volta ao login.
  - Sem `EXPO_PUBLIC_API_URL`, exibe tela de instrução sem chamar `fetch`; falha de rede exibe *"Não foi possível falar com o servidor."*.
  - Telas em `src/mobile/src/features/<area>/` com rotas puras em `src/mobile/src/app/`; tipos espelhados da web com `// Mirrors` sem importar `src/web` e sem `any` explícito.
  - Identidade visual sincronizada: teste automatizado valida que as 17 cores de `shared/theme.ts` coincidem com `src/web/src/index.css` e usa as fontes `Bricolage Grotesque`, `Instrument Sans` e `JetBrains Mono`.

## Comandos de Prova

```powershell
dotnet test tests/BuildYourOwnAI.Api.Tests --filter "FullyQualifiedName~MobileAuthTests"
npm --prefix src/mobile test
npm --prefix src/mobile run typecheck
npm --prefix src/mobile run bundle
```
