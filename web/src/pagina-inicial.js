const state = {
  all: []
};

const requestOptions = { method: "GET" };

fetch("http://localhost:3000/lives", requestOptions)
  .then((response) => response.json())
  .then((result) => {
    state.all = (Array.isArray(result) ? result : []).map((item, idx) => ({
      ...item,
      participantes: Array.isArray(item.participantes)
        ? item.participantes
        : String(item.participantes || "")
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean),
      id: item.id ?? idx + 1,
    }));
    renderTable(state.all);
  })
  .catch(() => {
    renderTable(state.all);
  });

function getItemDate(item) {
  const raw =
    item.data ?? item.date ?? item.data_live ?? item.createdAt ?? null;

  if (!raw) return null;

  const d = new Date(
    typeof raw === "string" && /^\d{4}-\d{2}-\d{2}$/.test(raw)
      ? `${raw}T00:00:00`
      : raw
  );
  return isNaN(d.getTime()) ? null : d;
}

function renderTable(list) {
  const tbody = document.getElementById("lista");
  tbody.innerHTML = "";

  list.forEach((item) => {
    const participantesTexto = (item.participantes || []).join(", ");
    const tr = document.createElement("tr");
    tr.innerHTML = `
        <td>${item.responsavel ?? "-"}</td>
        <td>${participantesTexto}</td>
        <td>${item.linha ?? "-"}</td>
        <td>${item.sistema ?? "-"}</td>
        <td>${item.plataforma ?? "-"}</td>
        <td><a href="${
          item.link
        }" class="link-video" target="_blank" rel="noopener noreferrer">Abrir vídeo</a></td>
        <td>
          <a href="editar.html?id=${item.id}">
            <span class="material-symbols-outlined">edit</span>
          </a>
        </td>
      `;
    tbody.appendChild(tr);
  });
}

function applyFilters() {
  const q = document.getElementById("searchInput").value.trim().toLowerCase();
  const startVal = document.getElementById("startDate").value;
  const endVal = document.getElementById("endDate").value;

  const start = startVal ? new Date(`${startVal}T00:00:00`) : null;
  const end = endVal ? new Date(`${endVal}T23:59:59`) : null;

  const filtered = state.all.filter((item) => {
    const bucket = [
      item.responsavel,
      (item.participantes || []).join(" "),
      item.linha,
      item.sistema,
      item.plataforma,
    ]
      .join(" ")
      .toLowerCase();

    const matchesText = !q || bucket.includes(q);

    const d = getItemDate(item);
    const matchesStart = !start || (d && d >= start);
    const matchesEnd = !end || (d && d <= end);

    const needsDate = !!(start || end);
    const hasValidDate = !!d;

    const matchesDate = needsDate
      ? hasValidDate && matchesStart && matchesEnd
      : true;

    return matchesText && matchesDate;
  });

  renderTable(filtered);
}

document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("filterBtn");
  const search = document.getElementById("searchInput");

  btn.addEventListener("click", applyFilters);

  search.addEventListener("keydown", (e) => {
    if (e.key === "Enter") applyFilters();
  });
});
