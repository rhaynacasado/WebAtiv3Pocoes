import express from "express";
import cors from "cors";
import { sequelize } from "./database.js";
import Potion from "./models/Potion.js";

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// Listar poções
app.get("/pocoes", async (req, res) => {
  const pocoes = await Potion.findAll();
  res.json(pocoes);
});

app.post("/pocoes", async (req, res) => {
  try {
    const { nome, descricao, imagem, preco } = req.body;

    // VALIDAÇÃO: nome obrigatório
    if (!nome || nome.trim() === "")
      return res.status(400).json({ error: "Nome é obrigatório." });

    // VALIDAÇÃO: preço obrigatório
    if (preco === undefined || preco === null || preco === "")
      return res.status(400).json({ error: "Preço é obrigatório." });

    // VALIDAÇÃO: preço deve ser número
    if (isNaN(preco))
      return res.status(400).json({ error: "Preço deve ser numérico." });

    // VALIDAÇÃO: nomde não deve ser duplicado (case insensitive)
    const existente = await Potion.findOne({
      where: sequelize.where(
        sequelize.fn("LOWER", sequelize.col("nome")),
        nome.toLowerCase()
      )
    });

    if (existente)
      return res.status(400).json({ error: "Já existe uma poção com esse nome." });


    // Criar a poção
    const potion = await Potion.create({
      nome: nome.trim(),
      descricao,
      imagem,
      preco: Number(preco)
    });

    res.json(potion);

  } catch (error) {
    res.status(500).json({
      error: "Erro ao cadastrar poção.",
      detalhes: error.toString()
    });
  }
});

// Buscar uma poção por id
app.get("/pocoes/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const potion = await Potion.findByPk(id);
    if (!potion) return res.status(404).json({ error: "Poção não encontrada." });
    res.json(potion);
  } catch (error) {
    res.status(500).json({ error: "Erro ao buscar poção.", detalhes: error.toString() });
  }
});

// Remover poção
app.delete("/pocoes/:id", async (req, res) => {
  const { id } = req.params;
  await Potion.destroy({ where: { id } });
  res.json({ message: "Removido com sucesso" });
});

// Editar poção existente
app.put("/pocoes/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { nome, descricao, imagem, preco } = req.body;

    if (!nome || nome.trim() === "")
      return res.status(400).json({ error: "Nome é obrigatório." });

    if (preco === undefined || preco === null || preco === "")
      return res.status(400).json({ error: "Preço é obrigatório." });

    if (isNaN(preco))
      return res.status(400).json({ error: "Preço deve ser numérico." });

    // Verificar nome duplicado (case insensitive), mas ignorando o próprio ID
    const existente = await Potion.findOne({
      where: sequelize.where(
        sequelize.fn("LOWER", sequelize.col("nome")),
        nome.toLowerCase()
      )
    });

    if (existente && existente.id != id)
      return res.status(400).json({ error: "Já existe uma poção com esse nome." });

    const potion = await Potion.findByPk(id);

    if (!potion)
      return res.status(404).json({ error: "Poção não encontrada." });

    await potion.update({
      nome: nome.trim(),
      descricao,
      imagem,
      preco: Number(preco)
    });

    res.json(potion);

  } catch (error) {
    res.status(500).json({ error: "Erro ao editar poção.", detalhes: error.toString() });
  }
});


// Inicializa BD com poções
async function start() {
  await sequelize.sync();
  app.listen(3000, () => console.log("Servidor rodando em http://localhost:3000"));
}

start();
