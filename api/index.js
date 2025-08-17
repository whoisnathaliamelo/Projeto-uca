const cors = require("cors");
const express = require("express");

const app = express();
app.use(cors());

const lives = [
  {
    id: 1,
    responsavel: "Nathália",
    participantes: ["David"],
    linha: "Contabil",
    sistema: "Departamento Pessoal",
    data: new Date(2025, 7, 15),
    link: "https://www.youtube.com/watch?v=hgFQgtsYG30",
    plataforma: "Youtube",
  },
];

function buildPayload(body = {}) {
  const participantesRaw = body.participantes;
  const participantes = Array.isArray(participantesRaw)
    ? participantesRaw
        .flatMap((v) => String(v).split(","))
        .map((s) => s.trim())
        .filter(Boolean)
    : String(participantesRaw || "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);

  let data;
  if (body.data) {
    const d = new Date(body.data);
    if (!isNaN(d)) data = d;
  }

  const formatedData = {
    responsavel: (body.responsavel || "").trim(),
    participantes,
    linha: body.linha || "",
    sistema: body.sistema || "",
    data: data, 
    link: (body.link || "").trim(),
    plataforma: body.plataforma || "",
  };

  if (body.id != null && String(body.id).trim() !== "") {
    formatedData.id = Number(body.id);
  }

  return formatedData;
}


app.get("/lives/:id", (req, res) => {
  const id = Number(req.params.id);
  const live = lives.find((l) => l.id === id);
  if (!live) return res.status(404).json({ error: "Live não encontrada" });
  return res.json(live);
});

app.get("/lives", (req, res) => {
  return res.json(lives);
});


app.post(
  "/lives",
  [express.urlencoded({ extended: false }), express.json()],
  (req, res) => {
    const payload = buildPayload(req.body);

  
    Object.keys(payload).forEach((k) => {
      if (payload[k] === undefined || payload[k] === "") {
        delete payload[k];
      }
    });


    if (payload.id != null) {
      const liveIndex = lives.findIndex((l) => l.id === payload.id);
      if (liveIndex !== -1) {
        lives[liveIndex] = { ...lives[liveIndex], ...payload };
        return res.json(lives[liveIndex]);
      }
    }

    const obrigatorios = [
      "responsavel",
      "participantes",
      "link",
      "linha",
      "sistema",
      "plataforma",
    ];
    const faltando = obrigatorios.filter((k) =>
      k === "participantes"
        ? (payload.participantes?.length ?? 0) === 0
        : !payload[k]
    );
    if (faltando.length) {
      return res
        .status(400)
        .json({
          error: `Campos obrigatórios faltando: ${faltando.join(", ")}`,
        });
    }

    const nextId = lives.length ? Math.max(...lives.map((l) => l.id)) + 1 : 1;
    const nova = { id: nextId, ...payload, data: payload.data ?? new Date() };
    lives.push(nova);
    return res.status(201).json(nova);
  }
);


app.delete("/lives/:id", (req, res) => {
  const id = Number(req.params.id);
  const liveIndex = lives.findIndex((l) => l.id === id);
  if (liveIndex === -1)
    return res.status(404).json({ error: "Live não encontrada" });
  lives.splice(liveIndex, 1);
  return res.status(204).send();
});

app.listen(3000, () => console.log("API ouvindo em http://localhost:3000"));

function findLive(id) {
  if (!id) {
    return false;
  }
  const live = lives.find((l) => l.id === id);
  if (live) {
    return true;
  }
  return false;
}
