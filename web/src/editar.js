const params = new URLSearchParams(window.location.search);
const id = params.get("id");
console.log(id);

const requestOptions = {
  method: "GET",
};
fetch(`http://localhost:3000/lives/${id}`, requestOptions)
  .then((response) => response.json())
  .then((result) => {
    console.log(result);
    fillForm(result);
  })
  .catch((error) => console.error(error));

function fillForm(live) {
  const inputResponsavel = document.getElementById("responsavel");
  inputResponsavel.value = live.responsavel;

  const inputParticipantes = document.getElementById("participantes");
    inputParticipantes.value = live.participantes.join(" ,");
    
    const inputLink = document.getElementById("link");
    inputLink.value = live.link

  const selectLinha = document.getElementById("linha");
  selectLinha.value = live.linha;

  const selectSistema = document.getElementById("sistema");
    selectSistema.value = live.sistema;
    
    const selectPlataforma = document.getElementById("plataforma")
    selectPlataforma.value = live.plataforma

    const inputIdentificador = document.getElementById("identificador");
    inputIdentificador.value = live.id;
}
