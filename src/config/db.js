import { MongoClient } from "mongodb";

const client = new MongoClient("mongodb://localhost:27017");

await client.connect();

const db = client.db("meuBanco");

export const usuarios = db.collection("usuarios");