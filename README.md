# pend

CLI em Node/TypeScript para gerenciar pendências por repositório no arquivo `PENDENCIAS.md`.

## Documentação
| Documento | Para quê |
|---|---|
| [docs/PRD.md](docs/PRD.md) | Problema, solução, histórias e critérios de aceite |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Partes do sistema, dados, segurança, deploy |
| [docs/TESTING.md](docs/TESTING.md) | Testes por parte, comandos e definição de pronto |
| [docs/adr/](docs/adr/) | Decisões de arquitetura |
| [DESIGN.md](DESIGN.md) | Design system (tokens, componentes, regras) |
| [docs/API.md](docs/API.md) | Contrato da API, convenções, erros e versionamento |
| [docs/DATA.md](docs/DATA.md) | Modelo de dados, migrações, retenção e backup |

## Instalação
Requer Node.js 20+, git e yarn.

```bash
yarn global add https://github.com/LucasStop/pend
```

## Uso
Dentro de um repositório git:

```bash
pend add "revisar o PR"   # cria PENDENCIAS.md se não existir
pend list                 # abertos, numerados
pend done 1               # marca o item 1 como feito
```

## Desenvolvimento
```bash
yarn install
yarn typecheck && yarn lint && yarn test
```
Detalhes em [docs/TESTING.md](docs/TESTING.md).

## Contribuindo
- Trabalho começa numa issue; branch criada pela issue (`N-slug`).
- PR com `Closes #N`, título em Conventional Commits (`tipo(escopo): resumo`).

## Licença
Licença MIT. Veja [LICENSE](LICENSE).
