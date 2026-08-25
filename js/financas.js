// =====================================
// FINANÇAS - YARPUAL
// DASHBOARD FINANCEIRO
// =====================================


// =====================================
// ELEMENTOS
// =====================================

const descricao =
    document.getElementById("descricao");

const valor =
    document.getElementById("valor");

const tipo =
    document.getElementById("tipo");

const categoria =
    document.getElementById("categoria");

const mes =
    document.getElementById("mes");

const ano =
    document.getElementById("ano");

const adicionar =
    document.getElementById("adicionar");


// =====================================
// RESUMO
// =====================================

const saldo =
    document.getElementById("saldo");

const entradas =
    document.getElementById("entradas");

const despesas =
    document.getElementById("despesas");

const investimentos =
    document.getElementById("investimentos");

const patrimonio =
    document.getElementById("patrimonio");


// =====================================
// INDICADORES
// =====================================

const totalMovimentacoes =
    document.getElementById("totalMovimentacoes");

const mediaDespesas =
    document.getElementById("mediaDespesas");

const maiorDespesa =
    document.getElementById("maiorDespesa");

const taxaEconomia =
    document.getElementById("taxaEconomia");


// =====================================
// CATEGORIAS
// =====================================

const resumoCategorias =
    document.getElementById("resumoCategorias");


// =====================================
// LISTA
// =====================================

const listaFinanceira =
    document.getElementById("listaFinanceira");


// =====================================
// FILTROS
// =====================================

const filtroMes =
    document.getElementById("filtroMes");

const filtroAno =
    document.getElementById("filtroAno");

const filtroTipo =
    document.getElementById("filtroTipo");

const filtrar =
    document.getElementById("filtrar");

const limparFiltro =
    document.getElementById("limparFiltro");


// =====================================
// DATA ATUAL
// =====================================

const agora =
    new Date();


// =====================================
// CARREGAR DADOS
// =====================================

let movimentacoes =
    JSON.parse(
        localStorage.getItem("financas")
    ) || [];


// =====================================
// GARANTIR ARRAY
// =====================================

if (!Array.isArray(movimentacoes)) {

    movimentacoes = [];

}


// =====================================
// MIGRAR DADOS ANTIGOS
// =====================================

movimentacoes =
    movimentacoes.map(item => {

        return {

            id:
                item.id ||
                Date.now() +
                Math.random(),

            descricao:
                item.descricao ||
                "Movimentação",

            valor:
                Number(item.valor) || 0,

            tipo:
                item.tipo ||
                "despesa",

            categoria:
                item.categoria ||
                (
                    item.tipo === "entrada"
                        ? "Salário"
                        : item.tipo === "investimento"
                            ? "Investimento"
                            : "Despesa extra"
                ),

            data:
                item.data ||
                agora.toLocaleDateString(
                    "pt-BR"
                ),

            mes:
                Number(item.mes) ||
                agora.getMonth() + 1,

            ano:
                Number(item.ano) ||
                agora.getFullYear(),

            criadoEm:
                item.criadoEm ||
                agora.toISOString()

        };

    });


// =====================================
// SALVAR
// =====================================

localStorage.setItem(
    "financas",
    JSON.stringify(movimentacoes)
);


// =====================================
// MOEDA
// =====================================

function formatarMoeda(valor) {

    return Number(valor || 0)
        .toLocaleString(
            "pt-BR",
            {
                style: "currency",
                currency: "BRL"
            }
        );

}


// =====================================
// CALCULAR RESUMO
// =====================================

function calcularResumo(lista) {

    let totalEntradas = 0;

    let totalDespesas = 0;

    let totalInvestimentos = 0;


    lista.forEach(item => {

        const valorItem =
            Number(item.valor) || 0;


        if (item.tipo === "entrada") {

            totalEntradas +=
                valorItem;

        }


        if (item.tipo === "despesa") {

            totalDespesas +=
                valorItem;

        }


        if (item.tipo === "investimento") {

            totalInvestimentos +=
                valorItem;

        }

    });


    const saldoDisponivel =
        totalEntradas -
        totalDespesas -
        totalInvestimentos;


    const patrimonioAtual =
        saldoDisponivel +
        totalInvestimentos;


    return {

        totalEntradas,

        totalDespesas,

        totalInvestimentos,

        saldoDisponivel,

        patrimonioAtual

    };

}


// =====================================
// ATUALIZAR RESUMO
// =====================================

function atualizarResumo(lista) {

    const resumo =
        calcularResumo(lista);


    saldo.textContent =
        formatarMoeda(
            resumo.saldoDisponivel
        );


    entradas.textContent =
        `Entradas: ${formatarMoeda(
            resumo.totalEntradas
        )}`;


    despesas.textContent =
        `Despesas: ${formatarMoeda(
            resumo.totalDespesas
        )}`;


    investimentos.textContent =
        `Investimentos: ${formatarMoeda(
            resumo.totalInvestimentos
        )}`;


    patrimonio.textContent =
        `Patrimônio: ${formatarMoeda(
            resumo.patrimonioAtual
        )}`;

}


// =====================================
// INDICADORES
// =====================================

function atualizarIndicadores(lista) {

    const resumo =
        calcularResumo(lista);


    // TOTAL DE MOVIMENTAÇÕES

    totalMovimentacoes.textContent =
        lista.length;


    // =============================
    // DESPESAS
    // =============================

    const listaDespesas =
        lista.filter(
            item =>
                item.tipo === "despesa"
        );


    // MÉDIA

    if (listaDespesas.length > 0) {

        const media =
            resumo.totalDespesas /
            listaDespesas.length;


        mediaDespesas.textContent =
            formatarMoeda(media);

    }
    else {

        mediaDespesas.textContent =
            "R$ 0,00";

    }


    // =============================
    // MAIOR DESPESA
    // =============================

    if (listaDespesas.length > 0) {

        const maior =
            Math.max(
                ...listaDespesas.map(
                    item =>
                        Number(item.valor) || 0
                )
            );


        maiorDespesa.textContent =
            formatarMoeda(maior);

    }
    else {

        maiorDespesa.textContent =
            "R$ 0,00";

    }


    // =============================
    // TAXA DE ECONOMIA
    // =============================

    if (resumo.totalEntradas > 0) {

        const economia =
            (
                (
                    resumo.totalEntradas -
                    resumo.totalDespesas -
                    resumo.totalInvestimentos
                )
                /
                resumo.totalEntradas
            ) * 100;


        taxaEconomia.textContent =
            `${economia.toFixed(1)}%`;

    }
    else {

        taxaEconomia.textContent =
            "0%";

    }

}


// =====================================
// RESUMO POR CATEGORIA
// =====================================

function atualizarCategorias(lista) {

    resumoCategorias.innerHTML = "";


    const despesasLista =
        lista.filter(
            item =>
                item.tipo === "despesa"
        );


    if (!despesasLista.length) {

        resumoCategorias.innerHTML = `

            <p>
                Nenhuma despesa registrada.
            </p>

        `;

        return;

    }


    const categorias = {};


    despesasLista.forEach(item => {

        const nome =
            item.categoria ||
            "Outros";


        if (!categorias[nome]) {

            categorias[nome] = 0;

        }


        categorias[nome] +=
            Number(item.valor) || 0;

    });


    const categoriasOrdenadas =
        Object.entries(categorias)
            .sort(
                (a, b) =>
                    b[1] - a[1]
            );


    categoriasOrdenadas.forEach(
        ([nome, total]) => {

            const div =
                document.createElement(
                    "div"
                );


            div.className =
                "item";


            div.innerHTML = `

                <h3>
                    🏷️ ${nome}
                </h3>

                <strong>
                    ${formatarMoeda(total)}
                </strong>

            `;


            resumoCategorias.appendChild(
                div
            );

        }
    );

}


// =====================================
// MOSTRAR HISTÓRICO
// =====================================

function mostrarMovimentacoes(lista) {

    listaFinanceira.innerHTML = "";


    if (!lista.length) {

        listaFinanceira.innerHTML = `

            <div class="item">

                <p>
                    Nenhuma movimentação encontrada.
                </p>

            </div>

        `;

        return;

    }


    const ordenada =
        [...lista].sort(
            (a, b) =>
                Number(b.id) -
                Number(a.id)
        );


    ordenada.forEach(item => {

        let icone =
            "🟢";

        let nomeTipo =
            "Entrada";


        if (
            item.tipo === "despesa"
        ) {

            icone =
                "🔴";

            nomeTipo =
                "Despesa";

        }


        if (
            item.tipo === "investimento"
        ) {

            icone =
                "📈";

            nomeTipo =
                "Investimento";

        }


        const div =
            document.createElement(
                "div"
            );


        div.className =
            "item";


        div.innerHTML = `

            <h3>

                ${icone}

                ${item.descricao}

            </h3>


            <p>

                <strong>
                    ${nomeTipo}
                </strong>

            </p>


            <p>

                🏷️ Categoria:
                ${item.categoria || "Outros"}

            </p>


            <p>

                📅 ${item.data || "--"}

            </p>


            <p>

                📆
                ${item.mes || "--"}/${item.ano || "--"}

            </p>


            <strong>

                ${formatarMoeda(
                    item.valor
                )}

            </strong>


            <br>
            <br>


            <button
                onclick="removerMovimentacao(${item.id})"
            >

                🗑️ Excluir

            </button>

        `;


        listaFinanceira.appendChild(
            div
        );

    });

}


// =====================================
// ATUALIZAR DASHBOARD
// =====================================

function atualizarDashboard(lista) {

    atualizarResumo(lista);

    atualizarIndicadores(lista);

    atualizarCategorias(lista);

    mostrarMovimentacoes(lista);

}


// =====================================
// ADICIONAR MOVIMENTAÇÃO
// =====================================

if (adicionar) {

    adicionar.addEventListener(
        "click",
        () => {

            const nome =
                descricao.value.trim();


            const numero =
                Number(valor.value);


            const tipoSelecionado =
                tipo.value;


            const categoriaSelecionada =
                categoria.value;


            const mesSelecionado =
                Number(mes.value);


            const anoSelecionado =
                Number(ano.value);


            // =============================
            // VALIDAÇÃO
            // =============================

            if (!nome) {

                alert(
                    "Digite uma descrição."
                );

                return;

            }


            if (
                !numero ||
                numero <= 0
            ) {

                alert(
                    "Digite um valor válido."
                );

                return;

            }


            if (
                !mesSelecionado ||
                mesSelecionado < 1 ||
                mesSelecionado > 12
            ) {

                alert(
                    "Selecione um mês válido."
                );

                return;

            }


            if (
                !anoSelecionado ||
                anoSelecionado < 2000 ||
                anoSelecionado > 2100
            ) {

                alert(
                    "Digite um ano válido."
                );

                return;

            }


            // =============================
            // CRIAR MOVIMENTAÇÃO
            // =============================

            const novaMovimentacao = {

                id:
                    Date.now(),

                descricao:
                    nome,

                valor:
                    numero,

                tipo:
                    tipoSelecionado,

                categoria:
                    categoriaSelecionada,

                data:
                    agora.toLocaleDateString(
                        "pt-BR"
                    ),

                mes:
                    mesSelecionado,

                ano:
                    anoSelecionado,

                criadoEm:
                    agora.toISOString()

            };


            movimentacoes.push(
                novaMovimentacao
            );


            // =============================
            // SALVAR
            // =============================

            localStorage.setItem(
                "financas",
                JSON.stringify(
                    movimentacoes
                )
            );


            // =============================
            // LIMPAR
            // =============================

            descricao.value = "";

            valor.value = "";


            // =============================
            // ATUALIZAR
            // =============================

            atualizarDashboard(
                movimentacoes
            );


            alert(
                "Movimentação registrada com sucesso! 💰"
            );

        }
    );

}


// =====================================
// REMOVER
// =====================================

function removerMovimentacao(id) {

    const confirmar =
        confirm(
            "Deseja realmente excluir esta movimentação?"
        );


    if (!confirmar) {
        return;
    }


    movimentacoes =
        movimentacoes.filter(
            item =>
                item.id !== id
        );


    localStorage.setItem(
        "financas",
        JSON.stringify(
            movimentacoes
        )
    );


    atualizarDashboard(
        movimentacoes
    );

}


window.removerMovimentacao =
    removerMovimentacao;


// =====================================
// FILTROS
// =====================================

function aplicarFiltros() {

    let resultado =
        [...movimentacoes];


    // MÊS

    if (
        filtroMes.value !== "todos"
    ) {

        resultado =
            resultado.filter(
                item =>
                    Number(item.mes) ===
                    Number(filtroMes.value)
            );

    }


    // ANO

    if (
        filtroAno.value
    ) {

        resultado =
            resultado.filter(
                item =>
                    Number(item.ano) ===
                    Number(filtroAno.value)
            );

    }


    // TIPO

    if (
        filtroTipo.value !== "todos"
    ) {

        resultado =
            resultado.filter(
                item =>
                    item.tipo ===
                    filtroTipo.value
            );

    }


    atualizarDashboard(
        resultado
    );

}


// =====================================
// APLICAR FILTRO
// =====================================

if (filtrar) {

    filtrar.addEventListener(
        "click",
        aplicarFiltros
    );

}


// =====================================
// LIMPAR FILTRO
// =====================================

if (limparFiltro) {

    limparFiltro.addEventListener(
        "click",
        () => {

            filtroMes.value =
                "todos";

            filtroAno.value =
                "";

            filtroTipo.value =
                "todos";


            atualizarDashboard(
                movimentacoes
            );

        }
    );

}


// =====================================
// INICIALIZAÇÃO
// =====================================

atualizarDashboard(
    movimentacoes
);


console.log(
    "Dashboard financeiro da Yarpual carregado! 💰📊"
);