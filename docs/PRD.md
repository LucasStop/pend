# PRD — pend

CLI em Node/TypeScript para gerenciar pendências por repositório no arquivo `PENDENCIAS.md`.

## Problem Statement
Acompanhar pendências diárias em múltiplos repositórios sem um comando e formato único dificulta a organização entre terminais e projetos.

## Solution
CLI em Node/TypeScript com comandos `pend add`, `pend list` e `pend done` operando sobre o arquivo `PENDENCIAS.md` de cada repositório.

## User Stories
Cada história tem critério de aceite, que vira teste (ver [TESTING.md](TESTING.md), seção Rastreabilidade).

| ID | História | Critério de aceite (dado / quando / então) |
|---|---|---|
| US-01 | Como <papel>, quero <ação>, para <benefício> | Dado <contexto>, quando <ação>, então <resultado> |

## Implementation Decisions
- Plataforma e stack: Node.js, TypeScript, arquivo `PENDENCIAS.md` por repo
- Partes do sistema: ver [ARCHITECTURE.md](ARCHITECTURE.md).
- Decisões técnicas e de produto: ver [decisoes.md](decisoes.md).


## Testing Decisions
- Estratégia e matriz por parte: [TESTING.md](TESTING.md).
- <PREENCHER: o que torna um bom teste aqui, módulos que merecem teste mais pesado>

## Out of Scope
- `pend list --all` agregando os 6 repos do O Parceiro e os demais projetos (v2).

## Further Notes
- Marco: Semana 2 — `pend` publicado em repo separado. Pronto quando: CLI com README e instalável.
