const META_CALORIAS = 2250;


// ==============================
// BASE DE ALIMENTOS
// kcal por 100 g
// ==============================

const alimentos = {

    arroz: {
        nome: "Arroz",
        calorias: 130
    },

    feijao: {
        nome: "Feijão",
        calorias: 76
    },

    frango: {
        nome: "Frango",
        calorias: 165
    },

    carne: {
        nome: "Carne bovina",
        calorias: 250
    },

    ovo: {
        nome: "Ovo",
        calorias: 143
    },

    banana: {
        nome: "Banana",
        calorias: 89
    },

    aveia: {
        nome: "Aveia",
        calorias: 389
    },

    pao: {
        nome: "Pão",
        calorias: 265
    },

    brocolis: {
        nome: "Brócolis",
        calorias: 34
    },

    tomate: {
        nome: "Tomate",
        calorias: 18
    }

};


// ==============================
// ELEMENTOS
// ==============================

const nomeRefeicao =
    document.getElementById("nomeRefeicao");

const alimento =
    document.getElementById("alimento");

const quantidade =
    document.getElementById("quantidade");

const adicionarAlimento =
    document.getElementById("adicionarAlimento");

const alimentoExtra =
    document.getElementById("alimentoExtra");

const caloriasExtra =
    document.getElementById("caloriasExtra");

const adicionarExtra =
    document.getElementById("adicionarExtra");

const refeicaoAtual =
    document.getElementById("refeicaoAtual");

const totalRefeicao =
    document.getElementById("totalRefeicao");

const salvarRefeicao =
    document.getElementById("salvarRefeicao");

const listaRefeicoes =
    document.getElementById("listaRefeicoes");

const caloriasConsumidas =
    document.getElementById("caloriasConsumidas");

const caloriasRestantes =
    document.getElementById("caloriasRestantes");

const progressoCalorias =
    document.getElementById("progressoCalorias");


// ==============================
// DADOS
// ==============================

let alimentosDaRefeicao = [];

let refeicoes =
    JSON.parse(localStorage.getItem("alimentacao")) || [];


// ==============================
// CALCULAR CALORIAS
// ==============================

function calcularCalorias(caloriasPor100g, gramas) {

    return (caloriasPor100g * gramas) / 100;

}


// ==============================
// MOSTRAR REFEIÇÃO ATUAL
// ==============================

function atualizarRefeicaoAtual() {

    refeicaoAtual.innerHTML = "";

    let total = 0;


    alimentosDaRefeicao.forEach((item, index) => {

        total += item.calorias;


        refeicaoAtual.innerHTML += `

            <div class="item">

                <h3>
                    ${item.nome}
                </h3>

                <p>
                    ${item.quantidade
                        ? item.quantidade + " g"
                        : "Extra"}
                </p>

                <strong>
                    🔥 ${item.calorias.toFixed(0)} kcal
                </strong>

                <br><br>

                <button
                    onclick="removerAlimento(${index})">
                    Excluir
                </button>

            </div>

        `;

    });


    totalRefeicao.textContent =
        `Total: ${total.toFixed(0)} kcal`;

}


// ==============================
// ADICIONAR ALIMENTO DA BASE
// ==============================

adicionarAlimento.addEventListener("click", () => {

    const selecionado =
        alimento.value;

    const gramas =
        Number(quantidade.value);


    if (!selecionado || gramas <= 0) {

        alert(
            "Selecione um alimento e informe a quantidade."
        );

        return;
    }


    const dados =
        alimentos[selecionado];


    const kcal =
        calcularCalorias(
            dados.calorias,
            gramas
        );


    alimentosDaRefeicao.push({

        nome: dados.nome,

        quantidade: gramas,

        calorias: kcal

    });


    alimento.value = "";

    quantidade.value = "";


    atualizarRefeicaoAtual();

});


// ==============================
// ADICIONAR ALIMENTO EXTRA
// ==============================

adicionarExtra.addEventListener("click", () => {

    const nome =
        alimentoExtra.value.trim();

    const kcal =
        Number(caloriasExtra.value);


    if (!nome || kcal <= 0) {

        alert(
            "Informe o alimento e as calorias."
        );

        return;
    }


    alimentosDaRefeicao.push({

        nome: nome,

        quantidade: null,

        calorias: kcal

    });


    alimentoExtra.value = "";

    caloriasExtra.value = "";


    atualizarRefeicaoAtual();

});


// ==============================
// REMOVER ALIMENTO
// ==============================

function removerAlimento(index) {

    alimentosDaRefeicao.splice(index, 1);

    atualizarRefeicaoAtual();

}


// ==============================
// SALVAR REFEIÇÃO
// ==============================

salvarRefeicao.addEventListener("click", () => {

    const nome =
        nomeRefeicao.value.trim();


    if (!nome) {

        alert(
            "Digite o nome da refeição."
        );

        return;
    }


    if (alimentosDaRefeicao.length === 0) {

        alert(
            "Adicione pelo menos um alimento."
        );

        return;
    }


    let total = 0;


    alimentosDaRefeicao.forEach(item => {

        total += item.calorias;

    });


    refeicoes.push({

        nome: nome,

        alimentos: alimentosDaRefeicao,

        calorias: total

    });


    localStorage.setItem(
        "alimentacao",
        JSON.stringify(refeicoes)
    );


    alimentosDaRefeicao = [];

    nomeRefeicao.value = "";


    atualizarRefeicaoAtual();

    atualizarResumo();

    atualizarLista();

});


// ==============================
// RESUMO DO DIA
// ==============================

function atualizarResumo() {

    let consumidas = 0;


    refeicoes.forEach(refeicao => {

        consumidas += refeicao.calorias;

    });


    const restantes =
        META_CALORIAS - consumidas;


    caloriasConsumidas.textContent =
        `Consumidas: ${consumidas.toFixed(0)} kcal`;


    if (restantes >= 0) {

        caloriasRestantes.textContent =
            `Restantes: ${restantes.toFixed(0)} kcal`;

    } else {

        caloriasRestantes.textContent =
            `Excedeu: ${Math.abs(restantes).toFixed(0)} kcal`;

    }


    // ==========================
    // BARRA DE PROGRESSO
    // ==========================

    let porcentagem =
        (consumidas / META_CALORIAS) * 100;


    if (porcentagem > 100) {
        porcentagem = 100;
    }


    progressoCalorias.style.width =
        `${porcentagem}%`;

}


// ==============================
// LISTA DE REFEIÇÕES
// ==============================

function atualizarLista() {

    listaRefeicoes.innerHTML = "";


    refeicoes.forEach((refeicao, index) => {

        listaRefeicoes.innerHTML += `

            <div class="item">

                <h3>
                    ${refeicao.nome}
                </h3>

                <p>
                    🔥 ${refeicao.calorias.toFixed(0)} kcal
                </p>

                <button
                    onclick="removerRefeicao(${index})">
                    Excluir refeição
                </button>

            </div>

        `;

    });

}


// ==============================
// REMOVER REFEIÇÃO
// ==============================

function removerRefeicao(index) {

    refeicoes.splice(index, 1);


    localStorage.setItem(
        "alimentacao",
        JSON.stringify(refeicoes)
    );


    atualizarResumo();

    atualizarLista();

}


// ==============================
// INICIALIZAÇÃO
// ==============================

atualizarResumo();

atualizarLista();

atualizarRefeicaoAtual();