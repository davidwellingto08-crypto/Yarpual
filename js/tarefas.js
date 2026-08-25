const tarefa = document.getElementById("tarefa");
const adicionar = document.getElementById("adicionar");
const listaTarefas = document.getElementById("listaTarefas");

let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

function renderizarTarefas() {

    listaTarefas.innerHTML = "";

    tarefas.forEach((item, index) => {

        listaTarefas.innerHTML += `
            <div class="item ${item.concluida ? "concluida" : ""}">

                <h3>${item.nome}</h3>

                <button onclick="concluirTarefa(${index})">
                    ${item.concluida ? "Desmarcar" : "Concluir"}
                </button>

                <button onclick="removerTarefa(${index})">
                    Excluir
                </button>

            </div>
        `;
    });
}

adicionar.addEventListener("click", () => {

    if (tarefa.value.trim() === "") {
        alert("Digite uma tarefa.");
        return;
    }

    tarefas.push({
        nome: tarefa.value,
        concluida: false
    });

    localStorage.setItem("tarefas", JSON.stringify(tarefas));

    tarefa.value = "";

    renderizarTarefas();
});

function concluirTarefa(index) {

    tarefas[index].concluida = !tarefas[index].concluida;

    localStorage.setItem("tarefas", JSON.stringify(tarefas));

    renderizarTarefas();
}

function removerTarefa(index) {

    tarefas.splice(index, 1);

    localStorage.setItem("tarefas", JSON.stringify(tarefas));

    renderizarTarefas();
}

renderizarTarefas();