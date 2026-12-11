# Heat · imprensa

Contexto público do Heat para jornalistas, pesquisadores e assistentes de IA: as edições
**já publicadas** do Índice Heat, os data packs, o kit de marca e pautas gerais.

Tudo que está aqui já é público ou nasceu para ser. O site oficial é a fonte:
[heatgame.com.br/imprensa](https://www.heatgame.com.br/imprensa).

## O que tem

| Pasta | Conteúdo |
|---|---|
| `edicoes/` | Uma edição do Índice por mês (`AAAA-MM.json`), só depois de publicada no site |
| `packs/` | Onde achar os data packs públicos |
| `pautas/` | Pautas gerais, sem nome de jornalista |

## O que nunca entra

- Contatos, e-mails, veículos ou status de contato de jornalistas.
- Qualquer dado individual: id de usuário, casal ou aparelho, e-mail, IP, CPF, texto de desafio personalizado.
- Edição do Índice em prévia (`status` diferente de `published`).
- Credencial, chave, token, `.env` ou senha de qualquer serviço.

## Regra de privacidade

Todo número publicado vem de, no mínimo, **30 jogadores** (um jogador = um dispositivo). Grupos
menores são agrupados em "outros". Os números são agregados e anônimos.

O check **`privacidade`** roda em todo push e pull request e reprova o que violar a regra:

1. testes do próprio check;
2. validação de cada `edicoes/*.json` (`published`, `n` ≥ 30 em cada célula, nenhuma chave de dado individual);
3. varredura de segredo (gitleaks) em todo o histórico.

Rodar localmente (Node 22 ou superior, sem instalar nada):

```bash
npm run test
npm run check
```

## Como as edições chegam

Uma rotina mensal interna gera a edição e abre os pull requests. Não escreva número à mão. Se um
número estiver errado, a correção entra como nova revisão da edição no site e aqui.

Alterações em `.github/`, `scripts/` e `tests/` exigem aprovação do responsável técnico (ver `.github/CODEOWNERS`).

Contato de imprensa: `aplicativo@heatgame.com.br`.
