# Pendências por repo (pend): brief

## Objetivo
Gerenciar pendências por repositório em arquivo `PENDENCIAS.md` e alimentar o DevDeck.

## Stack
Node.js, TypeScript, arquivo `PENDENCIAS.md` por repo.

## Escopo do MVP
- `pend add`, `pend list` e `pend done` num repo usando `PENDENCIAS.md`

## Depois (v2)
- `pend list --all` agregando os 6 repos do O Parceiro e os demais projetos

## Decisões já tomadas
- O CLI de pendências alimenta o DevDeck e compartilha a mesma configuração de repos com o `cm`.
- Cada repositório mantém um arquivo `PENDENCIAS.md` atualizado na rotina diária.

## Marcos
- Semana 2: `pend` publicado em repo separado.

## Definição de pronto
- CLI com README e instalável.
