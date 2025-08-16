const express = require("express");
const app = express();
app.use(express.json());
const lives = [
  {
    id: 1,
    nome: "Nathália",
    email: "whoisnathaliamelo@gmail.com",
    participantes: "David",
    linha_sistema: "pack",
    sistema: "Departamento pessoal",
    data: new Date(2025, 7, 15),
    link: "https://www.youtube.com/watch?v=hgFQgtsYG30",
    plataforma: "Youtube",
  },
];
// retornar uma live especifica

app.get("/lives/:id", (req, res) => {
  const id = req.params.id;
  const live = lives.find((live) => {
    if (live.id == id) {
      return true;
    }
    return false;
  });
  return res.json(live);
});

// retornar todas as lives

app.get("/lives", (req, res) => {
  return res.json(lives);
});

// cria uma nova live no final do array

app.post("/lives", (req, res) => {
  const body = req.body;
  lives.push(body);
  return res.json(lives);
});

// deleta uma live

app.delete("/lives/:id", (req, res) => {
  const id = req.params.id;
  const liveIndex = lives.findIndex((live) => {
    if (live.id == id) {
      return true;
    }
    return false;
  });
  lives.splice(liveIndex, 1);
  return res.json(lives);
});

// atualiza uma live

app.put("/lives/:id", (req, res) => {
  const id = req.params.id;
  const body = req.body;
  const liveIndex = lives.findIndex((live) => {
    if (live.id == id) {
      return true;
    }
    return false;
  });
  lives[liveIndex] = {
    ...lives[liveIndex],
    ...body,
  };
  return res.json(lives[liveIndex]);
});

app.listen(3000);
