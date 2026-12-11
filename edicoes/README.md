# Edições do Índice Heat

Um arquivo por mês, `AAAA-MM.json`, espelho da edição **já publicada** em
`heat-landing-page` (`lib/heat-index/editions/AAAA-MM.ts`). Só entra aqui depois de
`status: "published"`: edição em prévia tem número provisório e não pode sair antes do site.

Contrato (o check recusa o que fugir):

- Raiz: `id` (`AAAA-MM`, igual ao nome do arquivo), `status: "published"`, `minSample: 30`,
  `unit: "players"` (jogadores = dispositivos), `method`, `period`, `publishedAt`.
- **Toda célula publicada carrega `n`**: o número de jogadores por trás dela, inteiro, no
  mesmo objeto. Célula é qualquer objeto com `value`, `share`, `likes`, `growth`,
  `othersShare` ou uma lista `values` de números. `n` abaixo de 30 reprova: agrupe em "outros".
- Quando há comparação com outro país (`compare`), o mesmo objeto traz `compareN` (≥ 30).
- Nenhuma chave de dado individual (`user_id`, `email`, `device_id`, `couple_id`, `ip`,
  `token`…) e nenhum e-mail, UUID ou CPF em texto.
- Desafio só do catálogo do Heat, nunca texto personalizado.

Quem gera o arquivo é a rotina mensal do Gabriel (ver o `README.md` da raiz). Não escreva número à mão.
