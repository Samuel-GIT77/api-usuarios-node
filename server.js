import express from "express";
import { MongoClient } from "mongodb";
import { createClient } from "redis";

const app = express();
app.use(express.json());

// 🔌 MongoDB
const mongoClient = new MongoClient("mongodb://localhost:27017");
await mongoClient.connect();

const db = mongoClient.db("meuBanco");
const usuarios = db.collection("usuarios");

// ⚡ Redis
const redisClient = createClient();
await redisClient.connect();

// -----------------------------
// 🟢 1. CADASTRAR USUÁRIO
// -----------------------------
app.post("/usuarios", async (req, res) => {
  const { nome, idade } = req.body;

  const novoUsuario = { nome, idade };

  await usuarios.insertOne(novoUsuario);

  // limpa cache
  await redisClient.del("usuarios");

  res.json({ mensagem: "Usuário cadastrado!" });
});

// -----------------------------
// 🔍 2. BUSCAR TODOS (com cache)
// -----------------------------
app.get("/usuarios", async (req, res) => {
  // tenta pegar do cache
  const cache = await redisClient.get("usuarios");

  if (cache) {
    console.log("⚡ Cache usado");
    return res.json(JSON.parse(cache));
  }

  console.log("🐢 Buscando no MongoDB");

  const lista = await usuarios.find().toArray();

  // salva no cache por 30 segundos
  await redisClient.setEx("usuarios", 30, JSON.stringify(lista));

  res.json(lista);
});

// -----------------------------
// 🔍 3. BUSCAR POR NOME
// -----------------------------
app.get("/usuarios/nome/:nome", async (req, res) => {
  const { nome } = req.params;

  const resultado = await usuarios.find({ nome }).toArray();

  res.json(resultado);
});

// -----------------------------
// 🔍 4. FILTRAR POR IDADE
// -----------------------------
app.get("/usuarios/idade/:idade", async (req, res) => {
  const idade = parseInt(req.params.idade);

  const resultado = await usuarios.find({
    idade: { $gte: idade }
  }).toArray();

  res.json(resultado);
});

// -----------------------------
app.listen(3000, () => {
  console.log("🚀 Servidor rodando em http://localhost:3000");
});

app.use(express.json());

// CADASTRO
app.post("/usuarios", async (req, res) => {
  const { nome, idade } = req.body;

  if (!nome || !idade) {
    return res.status(400).json({ erro: "Nome e idade obrigatórios" });
  }

  const usuario = { nome, idade };

  await usuarios.insertOne(usuario);

  // limpa cache
  await redis.del("usuarios");

  res.json({ mensagem: "Usuário cadastrado!" });
});

import app from "./src/app.js";

app.listen(3000, () => {
  console.log("Servidor rodando 🚀");
});

import dotenv from "dotenv";
dotenv.config();

console.log("Usuário criado:", nome);