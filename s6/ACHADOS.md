# S6 · Parte A — Achados no painel de clientes

Avaliador(a): André Vinícius Barros Macambira

| # | Onde | O que observei | Heurística | Gravidade (0–4) | Resolvido no |
|---|------|----------------|------------|-----------------|--------------|
| 1 | Botão de salvar | Está escrito "POST" | 2 (mundo real) | 3 | Conserto 3 |
| 2 | Título, subtítulos e cabeçalho da tabela | Aparecem "CAD_CLI v0.3", "GET /clientes", "nm", "doc" | 2 (mundo real) | 3 | Consertos 1 e 3 |
| 3 | Canto superior direito e coluna `id` | Aparecem "store v0.3", "req", "env=dev", "build" e o número interno do cliente | 8 (minimalismo) | 2 | Conserto 3 |
| 4 | Salvar | Depois do clique, nada muda por cerca de um segundo | 1 (status do sistema) | 3 | Conserto 3 |
| 5 | Erro ao salvar | Aparece só "Erro 422" ou "Erro 409", minúsculo, no canto inferior, e some em 2 s | 9 (diagnosticar erros) | 4 | Conserto 3 |
| 6 | Campo de CPF | Nada informa que o CPF deve ter só os 11 números | 10 (ajuda) | 3 | Conserto 3 |
| 7 | Campos do formulário | Não há rótulo, só "nm_cliente", "nr_doc" e "ds_email", que somem ao digitar | 6 (reconhecer) | 3 | Conserto 3 |
| 8 | Remover | O `✕` apaga o cliente na hora, sem perguntar | 5 (prevenção de erros) | 4 | Conserto 3 |
| 9 | Ícone de remover | O botão que apaga é verde e o de salvar é vermelho | 4 (padrões) | 3 | Conserto 3 |
| 10 | Edição | A tela não indica que está editando, o botão continua "POST" | 1 (status do sistema) | 3 | Conserto 3 |
| 11 | Edição | Não há como cancelar uma edição | 3 (controle e liberdade) | 3 | Conserto 3 |
| 12 | Campo de CPF | A borda vermelha de um erro continua ali depois de clicar em editar outro cliente | 1 (status do sistema) | 2 | Conserto 3 |
| 13 | Formulário | Enter dentro de um campo não faz nada | 7 (eficiência) | 3 | Conserto 3 |
| 14 | Teclado | O Tab não chega no "POST" nem no `✕`, e o foco é invisível | WCAG (Operável) | 4 | Consertos 2 e 3 |
| 15 | Página inteira | Textos em cinza-claro sobre fundo claro, com letras de 10 a 13 px | 8 (minimalismo) / WCAG (Perceptível) | 3 | Conserto 2 |
| 16 | Ações da tabela | "alt" e `✕` são minúsculos e colados | 4 (padrões) / WCAG (Operável) | 2 | Conserto 3 |

## Lighthouse (Acessibilidade, Desktop)

- Antes dos consertos: 47
- Depois do Passo A6: 93
- Depois do Passo A7: 100
- Depois do Passo A8: 100

## Teste do teclado

- Antes: consegui cadastrar um cliente só com o teclado? Não. O Tab passa pelos três campos e pelos links "alt", nunca chega no "POST" nem no `✕`, Enter não envia e o foco não aparece.
- Depois: Sim. O Tab passa por Nome, CPF, E-mail, Salvar e por Editar/Remover de cada linha, Enter envia o formulário e o foco vai para "Clientes cadastrados" depois de remover.
