# Concessionária · Painel

Cadastro e controle de concessionárias e dos veículos de cada uma.
Projeto 1 da disciplina Programação Web (UEPB, 2026.2), do Prof. Rodrigo Alves Costa.

- **Aplicação:** (a publicar)
- **API:** (a publicar)
- **Vídeo de apresentação:** (a gravar)

> A API é pensada para o plano grátis do Render: o primeiro acesso pode levar cerca de
> um minuto, e os dados voltam aos de exemplo a cada reinício do serviço.

## Tecnologias

- Backend: Node.js 24, Express 5, TypeScript, SQLite (`node:sqlite`, SQL puro)
- Frontend: HTML, CSS, Bootstrap 5, JavaScript puro (ES Modules, `fetch`)

## Como rodar localmente

Pré-requisito: Node.js 24 ou superior (o Node executa os arquivos `.ts` direto).

```bash
# 1. API
cd backend
npm install
cp .env.example .env
npm run dev                      # http://localhost:3000

# 2. Frontend (em outro terminal)
cd frontend
npx http-server -p 5500 -c-1     # http://localhost:5500
```

## Rotas da API

| Método | Rota | O que faz | Respostas |
|---|---|---|---|
| GET | / | Verifica se a API está no ar | 200 |
| GET | /concessionarias | Lista as concessionárias | 200 |
| POST | /concessionarias | Cria uma concessionária | 201, 400, 409 |
| GET | /concessionarias/:id | Busca uma concessionária | 200, 404 |
| PUT | /concessionarias/:id | Atualiza uma concessionária | 200, 400, 404, 409 |
| DELETE | /concessionarias/:id | Remove uma concessionária | 204, 404, 409 |
| GET | /veiculos | Lista os veículos (filtro opcional `?concessionariaId=`) | 200 |
| POST | /veiculos | Cria um veículo | 201, 400, 409, 422 |
| GET | /veiculos/:id | Busca um veículo | 200, 404 |
| PUT | /veiculos/:id | Atualiza um veículo | 200, 400, 404, 409, 422 |
| DELETE | /veiculos/:id | Remove um veículo | 204, 404 |

Erros seguem o formato `{ "erro": "mensagem" }`. A sequência de testes está em [backend/TESTES.md](backend/TESTES.md).

## Regras de negócio

- Nome, CNPJ e cidade são obrigatórios e não podem ser vazios (400).
- O CNPJ é único entre as concessionárias (409).
- Uma concessionária com veículos não pode ser removida (409).
- Todos os campos do veículo são obrigatórios na criação (400).
- O ano vai de 1900 até o ano seguinte ao atual (400).
- O preço é um inteiro de centavos maior que zero (400).
- A placa é gravada em maiúsculas e é única (409).
- O veículo precisa pertencer a uma concessionária existente (422).

## Estrutura

```
backend/
  src/
    routes/        mapeia URL → controller
    controllers/   lê a requisição, chama o service, responde
    services/      regras de negócio
    models/        acesso ao banco (SQL)
    middleware/    logger e tratamento de erros
    db.ts          conexão, schema e dados de exemplo
frontend/
  js/
    api.js         camada HTTP (fetch)
    services/      regras da tela
    state/         estado da aplicação
    ui/            desenho da tela
MODELAGEM.md       modelagem de classes (S2)
s1/ … s4/          exercícios das semanas
```

Estados de tela e casos de teste do frontend: [frontend/TELAS.md](frontend/TELAS.md).

## Autor

André Vinícius Barros Macambira · UEPB
