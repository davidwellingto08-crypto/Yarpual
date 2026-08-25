const exercicio = document.getElementById("exercicio");
const series = document.getElementById("series");
const repeticoes = document.getElementById("repeticoes");
const carga = document.getElementById("carga");
const rir = document.getElementById("rir");

const adicionarExercicio =
    document.getElementById("adicionarExercicio");

const finalizarTreino =
    document.getElementById("finalizarTreino");

const listaTreino =
    document.getElementById("listaTreino");

const nomeTreino =
    document.getElementById("nomeTreino");

const descricaoTreino =
    document.getElementById("descricaoTreino");


const treinos = [
    {
        nome: "UPPER A",
        descricao: "Peito • Costas • Ombros • Braços"
    },
    {
        nome: "LOWER A",
        descricao: "Quadríceps • Posterior • Glúteos • Panturrilhas"
    },
    {
        nome: "UPPER B",
        descricao: "Peito • Costas • Ombros • Braços"
    },
    {
        nome: "LOWER B",
        descricao: "Quadríceps • Posterior • Glúteos • Panturrilhas"
    }
];


let indiceTreino =
    Number(localStorage.getItem("indiceTreino")) || 0;


let treinoAtual =
    JSON.parse(localStorage.getItem("treinoAtual")) || [];


function mostrarTreino() {

    const treino = treinos[indiceTreino];

    nomeTreino.textContent = treino.nome;

    descricaoTreino.textContent =
        treino.descricao;
}


function atualizarTreino() {

    listaTreino.innerHTML = "";

    treinoAtual.forEach((item, index) => {

        listaTreino.innerHTML += `

            <div class="item">

                <h3>${item.exercicio}</h3>

                <p>
                    ${item.series} séries ×
                    ${item.repeticoes} repetições
                </p>

                <p>
                    🏋️ ${item.carga} kg
                </p>

                <p>
                    RIR: ${item.rir}
                </p>

                <button onclick="removerExercicio(${index})">
                    Excluir
                </button>

            </div>

        `;
    });
}


adicionarExercicio.addEventListener("click", () => {

    const nome = exercicio.value.trim();

    const quantidadeSeries =
        Number(series.value);

    const quantidadeRepeticoes =
        Number(repeticoes.value);

    const peso =
        Number(carga.value);

    const nivelRir =
        Number(rir.value);


    if (
        !nome ||
        quantidadeSeries <= 0 ||
        quantidadeRepeticoes <= 0 ||
        peso < 0 ||
        nivelRir < 0
    ) {

        alert(
            "Preencha todos os dados corretamente."
        );

        return;
    }


    treinoAtual.push({

        exercicio: nome,

        series: quantidadeSeries,

        repeticoes: quantidadeRepeticoes,

        carga: peso,

        rir: nivelRir

    });


    localStorage.setItem(
        "treinoAtual",
        JSON.stringify(treinoAtual)
    );


    exercicio.value = "";
    series.value = "";
    repeticoes.value = "";
    carga.value = "";
    rir.value = "";


    atualizarTreino();

});


function removerExercicio(index) {

    treinoAtual.splice(index, 1);

    localStorage.setItem(
        "treinoAtual",
        JSON.stringify(treinoAtual)
    );

    atualizarTreino();
}


finalizarTreino.addEventListener("click", () => {

    if (treinoAtual.length === 0) {

        alert(
            "Adicione pelo menos um exercício antes de finalizar."
        );

        return;
    }


    indiceTreino++;

    if (indiceTreino >= treinos.length) {
        indiceTreino = 0;
    }


    localStorage.setItem(
        "indiceTreino",
        indiceTreino
    );


    treinoAtual = [];

    localStorage.removeItem("treinoAtual");


    mostrarTreino();

    atualizarTreino();


    alert(
        `Treino finalizado! Próximo treino: ${treinos[indiceTreino].nome}`
    );

});


mostrarTreino();

atualizarTreino();