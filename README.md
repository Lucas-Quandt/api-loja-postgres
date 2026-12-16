# API REST Loja — Node.js, Express e PostgreSQL

API REST em camadas (**Routes → Controllers → Services → Repositories**) construída com **Node.js**, **Express** e **PostgreSQL** para gerenciamento de **Produtos** e **Pedidos**, preparada para consumo por clientes HTTP e aplicativos mobile (React Native / Emulador Android).

## Arquitetura do Projeto

```text
01-api-loja-postgres/
├── .env.example
├── .gitignore
├── banco.sql
├── package.json
├── README.md
└── src/
    ├── config/
    │   └── database.js           # Pool de conexão com o PostgreSQL
    ├── repositories/
    │   ├── produtoRepository.js  # Consultas SQL da tabela produtos
    │   └── pedidoRepository.js   # Consultas SQL da tabela pedidos (com JOIN)
    ├── services/
    │   ├── produtoService.js     # Validações e regras de negócio de Produtos
    │   └── pedidoService.js      # Regras de negócio e cálculo de valor_total
    ├── controllers/
    │   ├── produtoController.js  # Camada HTTP para Produtos
    │   └── pedidoController.js   # Camada HTTP para Pedidos
    ├── routes/
    │   ├── produtoRoutes.js      # Endpoints /produtos
    │   ├── pedidoRoutes.js       # Endpoints /pedidos
    │   └── index.js              # Agrupador central de rotas
    ├── middlewares/
    │   └── errorHandler.js       # Tratamento centralizado de erros HTTP
    ├── app.js                    # Configuração do Express (CORS, JSON, rotas)
    └── server.js                 # Inicialização do servidor na porta 3000 (0.0.0.0)
```

## Tecnologias Utilizadas

- [Node.js](https://nodejs.org/)
- [Express](https://expressjs.com/)
- [PostgreSQL](https://www.postgresql.org/) com driver [`pg`](https://node-postgres.com/)
- [`cors`](https://www.npmjs.com/package/cors) e [`dotenv`](https://www.npmjs.com/package/dotenv)

## Pré-requisitos

- **Node.js** (v18 ou superior, com suporte a `--watch`)
- **PostgreSQL** rodando localmente (porta padrão `5432`)

## Configuração e Execução

### 1. Clonar o repositório e instalar as dependências

```bash
git clone https://github.com/Lucas-Quandt/01-api-loja-postgres.git
cd 01-api-loja-postgres
npm install
```

### 2. Criar as tabelas no PostgreSQL

Execute o script [`banco.sql`](./banco.sql) no seu banco PostgreSQL (via DBeaver, pgAdmin 4 ou `psql`) para criar as tabelas `produtos` e `pedidos` e inserir os dados iniciais.

### 3. Configurar as variáveis de ambiente

Copie o arquivo `.env.example` para `.env` na raiz do projeto e ajuste com as credenciais do seu PostgreSQL:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=sua_senha_aqui
DB_NAME=postgres
```

### 4. Iniciar o servidor

Em modo de desenvolvimento (reinício automático ao salvar):

```bash
npm run dev
```

Ou em modo padrão:

```bash
npm start
```

A API ficará disponível em:
- **Local:** `http://localhost:3000`
- **Emulador Android:** `http://10.0.2.2:3000`

## Endpoints da API

### Status
| Método | Rota | Descrição |
| :--- | :--- | :--- |
| `GET` | `/` | Verifica se a API está operando e lista as rotas principais |

### Produtos (`/produtos`)
| Método | Rota | Descrição |
| :--- | :--- | :--- |
| `GET` | `/produtos` | Lista todos os produtos ordenados por ID |
| `GET` | `/produtos/:id` | Busca um produto pelo ID |
| `POST` | `/produtos` | Cadastra um novo produto |
| `PUT` | `/produtos/:id` | Atualiza um produto existente |
| `DELETE` | `/produtos/:id` | Remove um produto pelo ID |

**Exemplo de Body (`POST /produtos` e `PUT /produtos/:id`):**
```json
{
  "nome": "Webcam Full HD 1080p",
  "categoria": "Perifericos",
  "preco": 210.00,
  "estoque": 10
}
```

### Pedidos (`/pedidos`)
| Método | Rota | Descrição |
| :--- | :--- | :--- |
| `GET` | `/pedidos` | Lista todos os pedidos com nome e preço do produto (`INNER JOIN`) |
| `GET` | `/pedidos/:id` | Busca um pedido pelo ID |
| `POST` | `/pedidos` | Cria um novo pedido (calcula `valor_total` automaticamente) |
| `PUT` | `/pedidos/:id` | Atualiza um pedido existente (recalcula `valor_total`) |
| `DELETE` | `/pedidos/:id` | Remove um pedido pelo ID |

**Exemplo de Body (`POST /pedidos` e `PUT /pedidos/:id`):**
```json
{
  "cliente": "Fernanda Lima",
  "produto_id": 3,
  "quantidade": 2,
  "status": "Em Preparo"
}
```
