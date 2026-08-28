# CRUD de Produtos com Node.js, MongoDB, Docker e Portainer

Aplicacao de Cadastro de Produtos (CRUD) desacoplada em Frontend e Backend, executada em containers Docker, com suporte ao Portainer e MongoDB Compass.

---

## Arquitetura do Projeto

- **Frontend**: Aplicacao Web servida por Nginx na porta 3000.
- **Backend**: API RESTful construida em Node.js com Express e Mongoose na porta 5000.
- **Banco de Dados**: MongoDB 7.0 conteinerizado com persistencia na porta 27017.
- **Gerenciamento**: Portainer CE na porta 9000.

---

## Como Executar

### 1. Iniciar os servicos
No terminal, dentro da pasta do projeto (`labweb`), execute:

```bash
docker compose up -d --build
```

### 2. Verificar status dos containers
```bash
docker compose ps
```

---

## Acesso aos Servicos

| Servico | URL / Conexao | Descricao |
| :--- | :--- | :--- |
| **Frontend** | [http://localhost:3000](http://localhost:3000) | Interface Web de cadastro e listagem |
| **Backend API** | [http://localhost:5000/api/produtos](http://localhost:5000/api/produtos) | Endpoints REST |
| **Health Check** | [http://localhost:5000/api/health](http://localhost:5000/api/health) | Status da API e banco |
| **Portainer CE** | [http://localhost:9000](http://localhost:9000) | Painel visual do Docker |
| **MongoDB Compass** | `mongodb://admin:secretpassword123@localhost:27017/?authSource=admin` | Conexao direta com o MongoDB |

---

## Endpoints da API REST (`/api/produtos`)

| Metodo | Endpoint | Descricao |
| :--- | :--- | :--- |
| `GET` | `/api/produtos` | Lista produtos (filtro por ?busca= e ?categoria=) |
| `GET` | `/api/produtos/:id` | Busca produto por ID |
| `POST` | `/api/produtos` | Cadastra novo produto |
| `PUT` | `/api/produtos/:id` | Atualiza produto |
| `DELETE` | `/api/produtos/:id` | Remove produto |
| `GET` | `/api/produtos/estatisticas` | Total de produtos e categorias |
| `GET` | `/api/health` | Status da aplicacao e conexao |

---

## Parar os Containers

Para parar a execucao:
```bash
docker compose down
```
