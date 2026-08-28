# Cadastro de Produtos

Projeto de CRUD de produtos com backend em Node.js (Express + Mongoose) e frontend desacoplado servido com Nginx.

## Estrutura

- `backend`: API REST em Node.js
- `frontend`: Interface web em HTML, Tailwind e JavaScript
- `docker-compose.yml`: Orquestração dos containers

## Como rodar

```bash
docker compose up -d --build
```

- Frontend: http://localhost:3000
- Backend: http://localhost:5000/api/produtos
- MongoDB: localhost:27017

## Rotas da API

- `GET /api/produtos` - Listar produtos
- `POST /api/produtos` - Criar produto
- `GET /api/produtos/:id` - Buscar por ID
- `PUT /api/produtos/:id` - Atualizar produto
- `DELETE /api/produtos/:id` - Deletar produto
- `GET /api/produtos/categorias` - Listar categorias