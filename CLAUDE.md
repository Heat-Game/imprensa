# imprensa — instruções para agentes

Este repo é **público**. Tudo que você escreve aqui pode ser lido por qualquer pessoa e por
rastreadores de IA no mesmo instante do push. Leia o `README.md` antes de qualquer coisa.

## Regras que não se negociam

1. **Só entra o que já foi publicado no site.** Edição do Índice só depois de `status: "published"`
   em `heat-landing-page`. Nunca copie número de prévia, de rascunho ou de conversa.
2. **Nunca escreva dado de pessoa**: contato, e-mail ou nome de jornalista, status de contato,
   id de usuário, casal ou aparelho. A lista de jornalistas mora numa planilha privada, fora do git.
3. **Nunca coloque credencial**: chave, token, senha, `.env`, nem "só para teste". Se algo
   assim aparecer num commit, avise o Gabriel na hora: a credencial é revogada, não só apagada.
4. **Mínimo de 30 jogadores** (dispositivos) em toda célula. Cada célula traz `n`. Abaixo de 30,
   agrupe em "outros". Não tente contornar o check; se ele reprovar, o número está errado ou fraco.
5. **Não altere** `.github/`, `scripts/`, `tests/` nem este arquivo sem o Gabriel: são o check
   que protege o repo e são donos dele (`.github/CODEOWNERS`).
6. **Não envie e-mail** nem leia caixa de entrada ou planilha de contatos. Aqui só se redige
   texto geral (pautas, modelos), sem endereçar uma pessoa.
7. **Não invente número.** Se faltar dado, deixe `null` e diga que falta. Cite sempre período,
   método e limitação da amostra, como o Índice faz.

## Fluxo

- Edições: geradas pela rotina interna, abertas como pull request. Você pode conferir texto e
  alegações. Não edite número à mão.
- Pautas: escreva em `pautas/`, um arquivo por pauta, com a edição de origem e os números citados.
- Tom: direto, sem exagero, sem promessa que os dados não sustentem.
