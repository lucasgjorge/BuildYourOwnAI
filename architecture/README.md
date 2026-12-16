# Arquitetura como Código — LikeC4 (C1 e C2)

Modelo arquitetural do **BuildYourOwnAI** em [LikeC4](https://likec4.dev), mantendo aderência estrita entre o código em `src/` e os diagramas.

## Arquivos

- [`likec4.config.json`](likec4.config.json) — configuração do projeto LikeC4.
- [`model.c4`](model.c4) — definição dos elementos, relacionamentos e views:
  - **C1 (`c1_contexto`):** Atores (`Usuário`, `Administrador`), sistema `BuildYourOwnAI` e sistemas externos (`OpenAI API`, `OpenRouter API`).
  - **C2 (`c2_containers`):** Containers reais do repositório (`Web SPA` em `src/web`, `Mobile App` em `src/mobile`, `Backend API` em `src/BuildYourOwnAI.Api` e `PostgreSQL + pgvector` via `docker-compose.yml`), tecnologias e protocolos de comunicação.

## Como visualizar localmente

```bash
npx likec4 serve architecture
```

Ou validar/exportar estático:

```bash
npx likec4 validate architecture
```
