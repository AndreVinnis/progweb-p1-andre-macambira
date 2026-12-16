# Relatório de Avaliação Heurística — Projeto 1

- Autor(a): André Vinícius Barros Macambira
- Projeto: painel de cadastro de concessionárias e de veículos
- O que foi avaliado: frontend local (`frontend/` com a API de `backend/` e um banco de teste)
- Navegador: Google Chrome 159, janela de 1366 × 768, com as tarefas e o teste do teclado executados por automação

## Lighthouse (Acessibilidade, Desktop)

- Antes das correções: 100 / 100 ![Lighthouse antes](docs/s6/lighthouse-antes.png)
- Depois das correções: 100 / 100 ![Lighthouse depois](docs/s6/lighthouse-depois.png)

A nota máxima desde o início não impediu que os problemas abaixo aparecessem nas tarefas e no teclado.

## Teste do teclado

- Consegui cadastrar um item só com o teclado? Sim, o Tab alcança todos os campos e botões e o Enter envia o formulário.
- O foco é visível? Sim, pela sombra azul do Bootstrap.
- Depois de remover um item, o foco foi para: o início da página (`<body>`). Após a correção, vai para o título da lista.

## Problema 1
- Onde: faixa de avisos, ao trabalhar na seção de veículos
- O que observei: ao salvar com campo vazio, cadastrar ou remover um veículo, a mensagem aparece no topo da página, fora da área visível. Na tela, nada parece acontecer
- Heurística violada: 1 (visibilidade do status do sistema)
- Gravidade: 3
- Correção proposta: manter a faixa de avisos visível durante a rolagem
- Evidência: ![Clique em Cadastrar veículo sem nenhuma mensagem visível](docs/s6/p1.png)

## Problema 2
- Onde: botão "Remover" das duas tabelas
- O que observei: depois de confirmar a remoção, o foco desaparece e volta para o início da página. Quem usa teclado precisa percorrer tudo de novo
- Heurística violada: WCAG, princípio Operável (ordem de foco), específico de SPA
- Gravidade: 3
- Correção proposta: levar o foco para o título da lista depois de recarregá-la
- Evidência: ![Lista após a remoção, sem foco em nenhum elemento](docs/s6/p2.png)

## Problema 3
- Onde: confirmação de remoção
- O que observei: a pergunta é "Remover o veículo #4?" ou "Remover a concessionária #1?", sem o nome. É preciso procurar o número na tabela
- Heurística violada: 6 (reconhecer em vez de lembrar)
- Gravidade: 2
- Correção proposta: citar o nome da concessionária ou a marca, o modelo e a placa do veículo

## Problema 4
- Onde: remover uma concessionária que tem veículos
- O que observei: a tela pede confirmação e só depois informa que a concessionária não pode ser removida
- Heurística violada: 5 (prevenção de erros)
- Gravidade: 2
- Correção proposta: avisar antes, sem pedir confirmação, quando houver veículos vinculados
- Evidência: ![Recusa exibida depois da confirmação](docs/s6/p3.png)

## Problema 5
- Onde: formulários, ao enviar um valor inválido
- O que observei: com o CNPJ "123", a frase aparece no topo, mas o campo CNPJ não é marcado, não recebe o foco e não fica ligado à mensagem
- Heurística violada: 9 (reconhecer, diagnosticar e sair do erro)
- Gravidade: 2
- Correção proposta: marcar o campo com `aria-invalid`, mostrar a frase junto dele e focá-lo
- Evidência: ![Erro de CNPJ longe do campo](docs/s6/p4.png)

## Problema 6
- Onde: formulários, ao começar uma edição
- O que observei: o erro da tentativa anterior continua na tela enquanto o formulário já mostra outro registro
- Heurística violada: 1 (visibilidade do status do sistema)
- Gravidade: 2
- Correção proposta: limpar o aviso ao editar ou cancelar
- Evidência: ![Erro antigo durante a edição da Serra Motors](docs/s6/p5.png)

## Problema 7
- Onde: botões "Editar" e "Remover" das tabelas
- O que observei: no código da página, todos têm o mesmo nome acessível. Um leitor de tela tende a anunciar "Editar" e "Remover" repetidos, sem dizer de qual item
- Heurística violada: WCAG, princípio Compreensível/Operável (propósito do controle)
- Gravidade: 2
- Correção proposta: `aria-label` com o nome do item

## Problema 8
- Onde: faixa de avisos
- O que observei: a região tem `aria-live`, porém fica oculta (`d-none`) até receber o texto. Por inspeção, há risco de o leitor de tela não anunciar a primeira mensagem (não testei com leitor de tela)
- Heurística violada: WCAG, princípio Robusto (mensagens de status), específico de SPA
- Gravidade: 2
- Correção proposta: deixar a região sempre presente e vazia, trocando apenas o texto e o estilo

## Problema 9
- Onde: subtítulo, rodapé e coluna "#"
- O que observei: aparecem "SPA em Vanilla JS consumindo a API do Projeto 1", "Semana 4" e o número interno de cada registro
- Heurística violada: 8 (design estético e minimalista)
- Gravidade: 1
- Correção proposta: trocar por um texto voltado ao usuário e retirar a coluna "#"
- Evidência: ![Tela inicial com o subtítulo técnico](docs/s6/inicio.png)

## Problema 10
- Onde: listas de concessionárias e de veículos
- O que observei: não há busca nem filtro, embora a API já aceite filtrar veículos por concessionária
- Heurística violada: 7 (flexibilidade e eficiência de uso)
- Gravidade: 1
- Correção proposta: campo de busca e filtro por concessionária

## Correções feitas

| Problema | O que mudei | Commit |
|----------|-------------|--------|
| 1 | Faixa de avisos fixa no topo durante a rolagem | d2f29e3 |
| 2 | Foco no título da lista depois de remover | 1c54175 |

Depois das correções:

![Aviso visível ao lado do formulário de veículos](docs/s6/p1-depois.png)

![Foco no título "Veículos" depois de remover](docs/s6/p2-depois.png)

## Resumo

- Total de problemas: 10
- De gravidade 3 ou 4: 2
- De acessibilidade: 3 (problemas 2, 7 e 8) · Específicos de SPA: 3 (problemas 1, 2 e 8)
- Os 3 que vou resolver no Projeto 2 (protótipo da próxima semana), já que os problemas 1 e 2 foram corrigidos aqui:
  1. Problema 5: o erro junto do campo encurta o caminho para corrigir o cadastro.
  2. Problema 3: a remoção não tem volta, então a confirmação precisa dizer o que será apagado.
  3. Problema 4: evita pedir uma decisão para uma ação que será recusada.
