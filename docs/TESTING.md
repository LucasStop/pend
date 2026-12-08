# Estratégia de testes — pend

Status: aprovada em 2026-12-08

| Parte | Risco principal | Tipos | Ferramenta | Roda em |
|---|---|---|---|---|
| Domínio | Alterar ou perder linhas do usuário | unitário | `node:test` | local, PR |
| CLI e arquivo | Argumento ou código de saída errado | integração em repo temporário | `node:test` | local, PR |
| Instalação | Pacote instalado não executa | smoke manual | `yarn global add` com prefixo temporário | antes de fechar a meta |

Estático: `tsc --noEmit`, `prettier --check` e gitleaks. Sem gate de cobertura. Bug corrigido entra com teste de regressão.

## Rastreabilidade
US-01 a US-03: um teste unitário por critério, mais uma jornada de integração add, list, done.

## Comandos
```bash
yarn typecheck
yarn lint
yarn test
```
