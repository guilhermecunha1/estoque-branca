<!-- ========================= PORTUGUÊS ========================= -->

<div align="center">

# 🧵 Estoque Branca

**API REST para gerenciamento de estoque de tecidos**

Uma solução desenvolvida sob demanda para organizar o controle de tecidos, acompanhar movimentações e facilitar a administração do estoque.

[![Node.js](https://img.shields.io/badge/Node.js-24.x-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-5.x-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Mongoose](https://img.shields.io/badge/Mongoose-ODM-880000?style=for-the-badge)](https://mongoosejs.com/)
[![Zod](https://img.shields.io/badge/Zod-Validation-3E67B1?style=for-the-badge)](https://zod.dev/)

[🇧🇷 Português](#-português) • [🇺🇸 English](#-english)

</div>

---

## 📌 Sobre o projeto

O **Estoque Branca** é uma API REST desenvolvida para atender à necessidade de gerenciamento de estoque de tecidos em um pequeno negócio.

A aplicação permite cadastrar e consultar tecidos, atualizar informações e registrar entradas e saídas, mantendo o histórico das movimentações. Também conta com configuração de estoque mínimo para auxiliar na identificação de materiais que precisam de reposição.

O projeto está em desenvolvimento e faz parte de uma solução que futuramente contará com uma interface web para facilitar a utilização pela equipe responsável pelo estoque.

## ✨ Funcionalidades

- **Cadastro de tecidos:** registro de nome, cor, fornecedor e quantidade disponível.
- **Consulta de estoque:** listagem e busca de tecidos cadastrados.
- **Atualização de informações:** edição dos dados dos tecidos.
- **Controle de entradas e saídas:** atualização da quantidade disponível a partir das movimentações.
- **Histórico de movimentações:** registro do tipo, quantidade e dados do tecido no momento da operação.
- **Estoque mínimo:** configuração de quantidade mínima e aviso quando é necessário repor um material.
- **Integridade do estoque:** validação de quantidade disponível e operações transacionais para manter os dados consistentes.

## 🛠️ Tecnologias

| Tecnologia | Utilização |
|---|---|
| [Node.js](https://nodejs.org/) | Ambiente de execução JavaScript |
| [Express 5](https://expressjs.com/) | Construção da API REST |
| [MongoDB](https://www.mongodb.com/) | Banco de dados NoSQL |
| [Mongoose](https://mongoosejs.com/) | Modelagem e operações com o MongoDB |
| [Zod](https://zod.dev/) | Validação dos dados recebidos |
| [dotenv](https://www.npmjs.com/package/dotenv) | Gerenciamento de variáveis de ambiente |

## 🏗️ Estrutura do projeto

A aplicação está organizada em camadas, separando as responsabilidades para facilitar a manutenção e a evolução do código.

```text
estoque-branca/
├── src/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   ├── fabricController.js
│   │   └── stockMovementController.js
│   ├── middlewares/
│   │   └── errorHandler.js
│   ├── models/
│   │   ├── Fabric.js
│   │   └── StockMovement.js
│   ├── routes/
│   │   ├── fabricRoutes.js
│   │   └── stockMovementRoutes.js
│   ├── services/
│   │   ├── fabricServices.js
│   │   └── stockMovementServices.js
│   ├── validators/
│   │   ├── fabricSchema.js
│   │   └── stockMovementSchema.js
│   └── app.js
├── server.js
├── .env
├── .gitignore
├── package.json
└── package-lock.json
```

### Responsabilidade de cada camada

| Diretório / arquivo | Responsabilidade |
|---|---|
| `config` | Configuração e conexão com o banco de dados. |
| `controllers` | Recebimento das requisições HTTP e envio das respostas. |
| `middlewares` | Tratamento centralizado de erros e outras etapas intermediárias. |
| `models` | Definição dos modelos e schemas do MongoDB com Mongoose. |
| `routes` | Definição dos endpoints e associação com os controllers. |
| `services` | Regras de negócio e operações relacionadas ao estoque. |
| `validators` | Validação e padronização dos dados com Zod. |
| `app.js` | Configuração do Express e registro das rotas e middlewares. |
| `server.js` | Inicialização do servidor e conexão com o banco de dados. |

## 🔌 Endpoints

As rotas abaixo representam os endpoints implementados atualmente. Os exemplos utilizam `http://localhost:9393` como endereço local.

### Tecidos — `/fabrics`

| Método | Endpoint | Descrição |
|---|---|---|
| `POST` | `/fabrics` | Cadastra um tecido. |
| `GET` | `/fabrics` | Lista os tecidos ativos. |
| `GET` | `/fabrics/:id` | Busca um tecido pelo ID. |
| `PUT` | `/fabrics/:id` | Atualiza os dados de um tecido. |
| `DELETE` | `/fabrics/:id` | Desativa um tecido. |

**Exemplo — cadastrar tecido**

```http
POST /fabrics
Content-Type: application/json
```

```json
{
  "name": "Algodão",
  "color": "Branco",
  "supplier": "Fornecedor Exemplo",
  "quantity": 100,
  "minimumStock": 25
}
```

### Movimentações — `/stock-movements`

| Método | Endpoint | Descrição |
|---|---|---|
| `GET` | `/stock-movements` | Lista o histórico de movimentações. |
| `POST` | `/stock-movements/entry` | Registra uma entrada no estoque. |
| `POST` | `/stock-movements/exit` | Registra uma saída do estoque. |

**Exemplo — registrar entrada ou saída**

```http
POST /stock-movements/entry
Content-Type: application/json
```

```json
{
  "fabric": "ID_DO_TECIDO",
  "quantity": 10
}
```

Para registrar uma saída, utilize `POST /stock-movements/exit` com o mesmo formato de corpo.

> As quantidades de tecidos são controladas em metros. O identificador enviado em `fabric` deve corresponder a um tecido cadastrado.

## ⚙️ Executando localmente

### Pré-requisitos

- [Node.js](https://nodejs.org/) instalado.
- Uma instância MongoDB local ou um cluster no [MongoDB Atlas](https://www.mongodb.com/atlas).

### 1. Clone o repositório

```bash
git clone https://github.com/guilhermecunha1/estoque-branca.git
cd estoque-branca
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Configure as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
PORT=9393
MONGO_URI=sua_string_de_conexao_mongodb
```

Substitua o valor de `MONGO_URI` pela string de conexão do seu banco de dados. Não compartilhe credenciais reais nem envie o arquivo `.env` para o repositório.

### 4. Inicie a aplicação

Modo de desenvolvimento, com reinicialização automática:

```bash
npm run dev
```

Modo de execução:

```bash
npm start
```

Por padrão, a API será iniciada em:

```text
http://localhost:9393
```

## 🚧 Próximos passos

O projeto continua em evolução. Entre as etapas planejadas estão:

- Implementar autenticação e autorização com permissões definidas por cargo.
- Desenvolver uma interface web para interação com a API, com auxílio de ferramentas de inteligência artificial.
- Preparar a aplicação para implantação e acesso pela internet.
- Ampliar a cobertura de testes automatizados e revisar os aspectos de segurança e produção.

## 👨‍💻 Autor

Desenvolvido por **[Guilherme Cunha](https://github.com/guilhermecunha1)**.

---

<!-- =========================== ENGLISH =========================== -->

<div align="center">

# 🧵 Estoque Branca

**REST API for fabric inventory management**

A solution developed to organize fabric inventory, track stock movements, and simplify inventory administration.

</div>

## 📌 About

**Estoque Branca** is a REST API designed to meet the inventory management needs of a small business.

The application supports fabric registration, data retrieval and updates, as well as stock entries and exits with movement history. It also includes minimum stock configuration to help identify materials that need replenishment.

The project is currently under development and is part of a broader solution that will eventually include a web interface for the team responsible for inventory management.

## ✨ Features

- **Fabric registration:** stores fabric name, color, supplier, and available quantity.
- **Inventory queries:** lists and retrieves registered fabrics.
- **Data updates:** allows fabric information to be updated.
- **Stock entries and exits:** updates available quantities based on stock movements.
- **Movement history:** records movement type, quantity, and a snapshot of fabric details at the time of the operation.
- **Minimum stock monitoring:** configurable minimum quantity and alerts when materials need replenishment.
- **Inventory integrity:** validates available quantities and uses database transactions to keep stock data consistent.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| [Node.js](https://nodejs.org/) | JavaScript runtime |
| [Express 5](https://expressjs.com/) | REST API framework |
| [MongoDB](https://www.mongodb.com/) | NoSQL database |
| [Mongoose](https://mongoosejs.com/) | MongoDB object modeling |
| [Zod](https://zod.dev/) | Request data validation |
| [dotenv](https://www.npmjs.com/package/dotenv) | Environment variable management |

## 🏗️ Project Structure

The application follows a layered organization, separating responsibilities to make the codebase easier to maintain and extend.

| Directory / file | Responsibility |
|---|---|
| `config` | Database configuration and connection. |
| `controllers` | Handles HTTP requests and responses. |
| `middlewares` | Centralized error handling and intermediate request processing. |
| `models` | MongoDB models and schemas using Mongoose. |
| `routes` | API endpoint definitions and controller mapping. |
| `services` | Business rules and inventory operations. |
| `validators` | Data validation and normalization with Zod. |
| `app.js` | Express configuration, routes, and middleware registration. |
| `server.js` | Server startup and database connection. |

## 🔌 API Endpoints

The following endpoints are currently implemented. Examples use `http://localhost:9393` as the local base URL.

### Fabrics — `/fabrics`

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/fabrics` | Creates a fabric record. |
| `GET` | `/fabrics` | Lists active fabrics. |
| `GET` | `/fabrics/:id` | Retrieves a fabric by ID. |
| `PUT` | `/fabrics/:id` | Updates fabric information. |
| `DELETE` | `/fabrics/:id` | Deactivates a fabric. |

### Stock Movements — `/stock-movements`

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/stock-movements` | Lists stock movement history. |
| `POST` | `/stock-movements/entry` | Registers a stock entry. |
| `POST` | `/stock-movements/exit` | Registers a stock exit. |

For entry and exit requests, send a JSON body containing the fabric ID and quantity:

```json
{
  "fabric": "FABRIC_ID",
  "quantity": 10
}
```

Fabric quantities are managed in meters.

## ⚙️ Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) installed.
- A local MongoDB instance or a [MongoDB Atlas](https://www.mongodb.com/atlas) cluster.

### 1. Clone the repository

```bash
git clone https://github.com/guilhermecunha1/estoque-branca.git
cd estoque-branca
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root:

```env
PORT=9393
MONGO_URI=your_mongodb_connection_string
```

Replace the `MONGO_URI` value with your database connection string. Never commit real credentials or share your `.env` file.

### 4. Run the application

Development mode:

```bash
npm run dev
```

Production-style start command:

```bash
npm start
```

By default, the API runs at:

```text
http://localhost:9393
```

## 🚧 Roadmap

The project is still evolving. Planned improvements include:

- Authentication and role-based authorization.
- A web interface built with the assistance of AI tools.
- Deployment and internet accessibility.
- Expanded automated test coverage and further security and production improvements.

## 👨‍💻 Author

Developed by **[Guilherme Cunha](https://github.com/guilhermecunha1)**.

