import { usuarios } from "../config/db.js";
import redis from "../config/redis.js";

export async function criarUsuario(req, res) {
  const { nome, idade } = req.body;

  if (!nome || !idade) {
    return res.status(400).json({ erro: "Nome e idade são obrigatórios" });
  }

  await usuarios.insertOne({ nome, idade });

  await redis.del("usuarios");

  res.json({ mensagem: "Usuário criado com sucesso" });
}

export async function listarUsuarios(req, res) {
  const cache = await redis.get("usuarios");

  if (cache) {
    console.log("CACHE");
    return res.json(JSON.parse(cache));
  }

  console.log("BANCO");

  const lista = await usuarios.find().toArray();

  await redis.setEx("usuarios", 30, JSON.stringify(lista));

  res.json(lista);
}