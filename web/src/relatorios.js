document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("usuarioInput");
  const cbPart = document.getElementById("cbParticipou");
  const cbResp = document.getElementById("cbResponsavel");
  const btn = document.getElementById("btnGerarCsv");

  let dados = [];

  fetch("http://localhost:3000/lives")
    .then((r) => r.json())
    .then((d) => (dados = Array.isArray(d) ? d : []))
    .catch(() => alert("Erro ao carregar dados de /lives."));

  btn.addEventListener("click", () => {
    const termo = input.value.trim().toLowerCase();
    if (!termo) {
      alert("Informe o usuário.");
      input.focus();
      return;
    }

    const filtrar = (item) => {
      const resp = String(item.responsavel || "")
        .toLowerCase()
        .includes(termo);

      const parts = Array.isArray(item.participantes)
        ? item.participantes
        : String(item.participantes || "")
            .split(",")
            .map((s) => s.trim());

      const part = parts.some((p) => String(p).toLowerCase().includes(termo));

      if (!cbResp.checked && !cbPart.checked) return resp || part;
      return (cbResp.checked && resp) || (cbPart.checked && part);
    };

    const lista = dados.filter(filtrar);

    if (!lista.length) {
      alert("Nenhum registro encontrado.");
      return;
    }

    const linhas = [
      [
        "Responsável",
        "Participantes",
        "Linha",
        "Sistema",
        "Plataforma",
        "Link",
      ],
    ];
    lista.forEach((i) => {
      const parts = Array.isArray(i.participantes)
        ? i.participantes
        : String(i.participantes || "")
            .split(",")
            .map((s) => s.trim());
      linhas.push([
        i.responsavel || "",
        parts.join(", "),
        i.linha || "",
        i.sistema || "",
        i.plataforma || "",
        i.link || "",
      ]);
    });

    const csv = linhas
      .map((l) => l.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","))
      .join("\n");

    const blob = new Blob(["\ufeff", csv], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "relatorio.csv";
    document.body.appendChild(a);
    a.click();
    URL.revokeObjectURL(a.href);
    a.remove();
  });
});
