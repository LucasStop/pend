# PRD — pend

CLI em Node/TypeScript para gerenciar pendências por repositório no arquivo `PENDENCIAS.md`.

## Problem Statement
Acompanhar pendências em vários repositórios sem um comando e um formato único dificulta a organização entre terminais e projetos.

## Solution
`pend add`, `pend list` e `pend done` sobre o `PENDENCIAS.md` na raiz do repositório.

## User Stories

| ID | História | Critério de aceite (dado / quando / então) |
|---|---|---|
| US-01 | Como dev, quero anotar uma pendência, para não perdê-la | Dado um repositório git, quando rodo `pend add "texto"`, então `- [ ] texto` entra no fim do `PENDENCIAS.md` (criado se não existir). Texto vazio é erro. |
| US-02 | Como dev, quero ver o que está aberto | Dado um `PENDENCIAS.md`, quando rodo `pend list`, então vejo os itens abertos numerados a partir de 1. Sem itens, o comando avisa e sai com 0. |
| US-03 | Como dev, quero concluir um item | Dado o número mostrado em `pend list`, quando rodo `pend done <n>`, então a linha vira `- [x]` e o resto do arquivo não muda. Número inexistente é erro e não altera nada. |

## Implementation Decisions
- Node.js e TypeScript; o arquivo é a única persistência.
- Instalação pelo GitHub, sem publicar no npm.

## Testing Decisions
- Ver [TESTING.md](TESTING.md). O mais pesado é preservar o conteúdo que o `pend` não escreveu.

## Out of Scope
- `pend list --all` e configuração de repositórios compartilhada com o `cm` (v2).
