# Arquitetura — pend

Status: aprovada em 2026-12-08

## Partes

| Parte | Responsabilidade | Tecnologia | Depende de |
|---|---|---|---|
| CLI | Ler argumentos, imprimir, código de saída | Node.js 20+ | Domínio, Arquivo |
| Domínio | Funções puras sobre o texto do Markdown: adicionar, listar, concluir | TypeScript | - |
| Arquivo | Ler e gravar `PENDENCIAS.md` | `node:fs` | Raiz do repo (`git rev-parse --show-toplevel`) |

## Fluxo
`pend <comando>` acha a raiz do repositório, lê o arquivo, aplica a função de domínio e grava.

## Decisões
- Fora de um repositório git o comando falha com mensagem clara.
- Item é qualquer linha iniciada por `- [ ]`, sem metadados nem IDs: a numeração é a posição entre os abertos.
- Sem dependência de execução.

## Distribuição
`yarn global add https://github.com/LucasStop/pend`; o script `prepare` compila na instalação.
