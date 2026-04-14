# 🚀 API de Usuários com Node.js, MongoDB e Redis

<<<<<<< HEAD
API REST desenvolvida com Node.js, utilizando MongoDB para persistência de dados e Redis para cache, com foco em performance e boas práticas de desenvolvimento backend.
=======
Este projeto é uma API REST desenvolvida com Node.js, utilizando MongoDB para persistência de dados e Redis para cache, com foco em performance e boas práticas de arquitetura.
>>>>>>> d79191fb2fb40cb25f4a30e9e2085a8b58d1971f

---

## 📌 Funcionalidades

<<<<<<< HEAD
* ✅ Cadastro de usuários
* ✅ Listagem de usuários
* 🔍 Busca de usuários
* ⚡ Cache com Redis para otimização de performance

---
=======
- ✅ Cadastro de usuários
- ✅ Listagem de usuários
- ✅ Filtro por nome e idade
- ⚡ Cache com Redis para otimização de performance

---

## 🛠 Tecnologias utilizadas
>>>>>>> d79191fb2fb40cb25f4a30e9e2085a8b58d1971f

## 🛠 Tecnologias utilizadas

<<<<<<< HEAD
* Node.js
* Express
* MongoDB
* Redis

---

## 🧱 Arquitetura do projeto

O projeto segue uma estrutura baseada em separação de responsabilidades (MVC simplificado):

```
src/
 ├── controllers/
 ├── routes/
 ├── config/
 └── app.js
```

* Controllers → lógica da aplicação
* Routes → definição de rotas
* Config → conexão com banco e cache
=======
---

## 🧱 Arquitetura

O projeto segue uma estrutura baseada em separação de responsabilidades (MVC simplificado):

- Controllers → lógica da aplicação
- Routes → definição de rotas
- Config → conexão com banco e cache
>>>>>>> d79191fb2fb40cb25f4a30e9e2085a8b58d1971f

---

## ⚙️ Como rodar o projeto

### 1. Clone o repositório
<<<<<<< HEAD

```bash
git clone https://github.com/Samuel-GIT77/api-usuarios-node.git
cd api-usuarios-node
```

---

### 2. Instale as dependências

```bash
npm install
```

---

### 3. Configure o ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
PORT=3000
MONGO_URL=mongodb://localhost:27017
```

---

### 4. Execute o projeto

```bash
node server.js
```

---

## 📡 Rotas da API

### 🔹 Criar usuário

POST `/usuarios`

```json
{
  "nome": "Samuel",
  "idade": 20
}
```

Resposta:

```json
{
  "mensagem": "Usuário criado com sucesso"
}
```

---

### 🔹 Listar usuários

GET `/usuarios`

Resposta:

```json
[
  {
    "nome": "Samuel",
    "idade": 20
  }
]
```

---

## 🧪 Testando com Postman

1. Abra o Postman
2. Crie uma requisição POST
3. URL:

```
http://localhost:3000/usuarios
```

4. Body → JSON:

```json
{
  "nome": "Samuel",
  "idade": 20
}
```

5. Clique em **Send**

---

## ⚡ Cache com Redis

A rota de listagem (`GET /usuarios`) utiliza Redis para armazenar temporariamente os dados.

### Funcionamento:

* Primeira requisição → busca no MongoDB 🐢
* Próximas requisições → resposta via Redis ⚡

Isso melhora significativamente a performance da API.

---

## 🎯 Objetivo do projeto

Este projeto foi desenvolvido com o objetivo de praticar:

* Desenvolvimento backend com Node.js
* Integração com banco NoSQL (MongoDB)
* Uso de cache com Redis
* Estruturação de APIs REST
* Boas práticas de organização de código

---

## 👨‍💻 Autor

Desenvolvido por **Samuel Santos**
=======

```bash
git clone https://github.com/SEU-USUARIO/api-usuarios-node.git
cd api-usuarios-node
>>>>>>> d79191fb2fb40cb25f4a30e9e2085a8b58d1971f
