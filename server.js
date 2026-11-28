const express = require("express");
const app = express();
const data = require("./data.json");

const PORT = process.env.PORT || 3000;

app.use(express.json());

// Lista todos os clientes
app.get("/clients", function (req, res) {
  res.json(data);
});

// Busca um cliente pelo id
app.get("/clients/:id", function (req, res) {
  const id = Number(req.params.id);
  const client = data.find((cli) => cli.id === id);

  if (!client) return res.status(404).json({ error: "Cliente não encontrado" });

  res.json(client);
});

// Cria um novo cliente (os dados ficam apenas em memória)
app.post("/clients", function (req, res) {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ error: "Os campos name e email são obrigatórios" });
  }

  const nextId = data.length > 0 ? Math.max(...data.map((cli) => cli.id)) + 1 : 1;
  const newClient = { id: nextId, name, email };

  data.push(newClient);

  res.status(201).json(newClient);
});

// Atualiza um cliente existente
app.put("/clients/:id", function (req, res) {
  const id = Number(req.params.id);
  const client = data.find((cli) => cli.id === id);

  if (!client) return res.status(404).json({ error: "Cliente não encontrado" });

  const { name, email } = req.body;

  if (name !== undefined) client.name = name;
  if (email !== undefined) client.email = email;

  res.json(client);
});

// Remove um cliente
app.delete("/clients/:id", function (req, res) {
  const id = Number(req.params.id);
  const index = data.findIndex((cli) => cli.id === id);

  if (index === -1) return res.status(404).json({ error: "Cliente não encontrado" });

  data.splice(index, 1);

  res.status(204).send();
});

app.listen(PORT, function () {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
