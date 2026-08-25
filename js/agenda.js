const data = document.getElementById("data");
const hora = document.getElementById("hora");
const titulo = document.getElementById("titulo");
const salvar = document.getElementById("salvar");
const lista = document.getElementById("lista");

let compromissos =
  JSON.parse(localStorage.getItem("agenda")) || [];

function renderizar() {
  lista.innerHTML = "";

  compromissos.forEach((item, index) => {
    lista.innerHTML += `
      <div class="item">
        <h3>${item.titulo}</h3>
        <p>📅 ${item.data} às ${item.hora}</p>
        <button onclick="remover(${index})">Excluir</button>
      </div>
    `;
  });
}

salvar.addEventListener("click", () => {
  if (!data.value || !hora.value || !titulo.value) {
    alert("Preencha todos os campos.");
    return;
  }

  compromissos.push({
    data: data.value,
    hora: hora.value,
    titulo: titulo.value
  });

  localStorage.setItem("agenda", JSON.stringify(compromissos));

  data.value = "";
  hora.value = "";
  titulo.value = "";

  renderizar();
});

function remover(index) {
  compromissos.splice(index, 1);
  localStorage.setItem("agenda", JSON.stringify(compromissos));
  renderizar();
}

renderizar();