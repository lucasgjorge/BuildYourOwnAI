# Especificações e Critérios de Aceite (`docs/specs`)

Consolidação dos critérios de aceite, rastreabilidade de ponta a ponta (História → Spec → Código/PR → Teste) e comandos de prova do **BuildYourOwnAI**. Os planos detalhados do fluxo `tlc-spec-lean` permanecem preservados em [`.specs/features/`](../../.specs/features/) e os cenários Gherkin em [`tests/BuildYourOwnAI.Api.Tests/BDD/`](../../tests/BuildYourOwnAI.Api.Tests/BDD/README.md).

## Índice e Rastreabilidade

| Área / Spec | Origem (`.specs/features/`) | BDD (`.feature`) | Principais Suítes de Teste |
| --- | --- | --- | --- |
| [01 — RAG MVP](01-rag-mvp.md) | `rag-mvp` | `01-autenticacao`, `03-documentos`, `04-assistentes`, `09-regras-transversais` | `AuthTests`, `AssistantsTests`, `DocumentsTests`, `AskTests`, `CrossCuttingTests`, `TextChunkerTests` |
| [02 — Organizações, Escolha Automática e Lacunas](02-organizacoes-roteamento-lacunas.md) | `jev-gaps`, `jev-choice` | `02-organizacoes`, `05-chat-e-escolha-automatica`, `07-lacunas` | `OrganizationsTests`, `RoutingTests`, `RoutingChoiceTests`, `GapsTests`, `MigrationTests` |
| [03 — Chat da Organização e Prévia de Fonte](03-chat-organizacao-e-previa.md) | `org-chat`, `source-preview` | `05-chat-e-escolha-automatica`, `06-fontes-e-previa` | `OrganizationRoutingTests`, `DocumentChunksTests`, `chat.test.tsx`, `home.test.tsx` |
| [04 — Perfil do Usuário e Sessão](04-perfil-usuario.md) | `user-name` | `01-autenticacao` | `AuthTests`, `DevAdminSeedTests`, `auth.test.tsx` |
| [05 — Modo Estudar](05-estudar.md) | `study-mode` | `08-estudar` | `StudySessionsTests`, `StudyAnswerTests`, `study.test.tsx` |
| [06 — App Mobile (Expo)](06-app-mobile.md) | `mobile-app` | — | `MobileAuthTests`, `src/mobile/src/**/*.test.ts(x)` |
| [07 — Uso, Custos e Admin](07-uso-e-custos-admin.md) | `admin-usage` | — | `UsageRecordingTests`, `UsageSchemaTests`, `AdminRoleTests`, `AdminUsageTests`, `ConversationUsageTests` |
