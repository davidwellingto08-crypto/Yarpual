// =====================================
// YARPUAL
// DASHBOARD PRINCIPAL
// =====================================


// =====================================
// FORMATAR MOEDA
// =====================================

function formatarMoeda(valor) {
    return Number(valor || 0).toLocaleString(
        "pt-BR",
        {
            style: "currency",
            currency: "BRL"
        }
    );
}


// =====================================
// OBTER FINANÇAS
// =====================================

function obterFinancasDashboard() {

    if (
        typeof Memoria !== "undefined" &&
        typeof Memoria.getFinancas === "function"
    ) {
        const dados = Memoria.getFinancas();

        return Array.isArray(dados)
            ? dados
            : [];
    }

    return [];
}


// =====================================
// CALCULAR FINANÇAS
// =====================================

function calcularResumoFinanceiro() {

    const movimentacoes =
        obterFinancasDashboard();

    let entradas = 0;
    let despesas = 0;
    let investimentos = 0;

    movimentacoes.forEach(item => {

        const valor =
            Number(item.valor) || 0;

        if (item.tipo === "entrada") {
            entradas += valor;
        }

        if (item.tipo === "despesa") {
            despesas += valor;
        }

        if (item.tipo === "investimento") {
            investimentos += valor;
        }

    });

    const saldo =
        entradas -
        despesas -
        investimentos;

    const patrimonio =
        saldo +
        investimentos;

    return {
        entradas,
        despesas,
        investimentos,
        saldo,
        patrimonio
    };
}


// =====================================
// DATA ATUAL
// =====================================

function obterDataAtual() {

    const agora = new Date();

    return {
        mes: agora.getMonth() + 1,
        ano: agora.getFullYear()
    };
}


// =====================================
// CALCULAR RESUMO DO MÊS
// =====================================

function calcularResumoMes() {

    const movimentacoes =
        obterFinancasDashboard();

    const dataAtual =
        obterDataAtual();

    let entradas = 0;
    let despesas = 0;
    let investimentos = 0;

    movimentacoes.forEach(item => {

        const mes =
            Number(item.mes);

        const ano =
            Number(item.ano);

        if (
            mes !== dataAtual.mes ||
            ano !== dataAtual.ano
        ) {
            return;
        }

        const valor =
            Number(item.valor) || 0;

        if (item.tipo === "entrada") {
            entradas += valor;
        }

        if (item.tipo === "despesa") {
            despesas += valor;
        }

        if (item.tipo === "investimento") {
            investimentos += valor;
        }

    });

    return {
        entradas,
        despesas,
        investimentos,
        resultado:
            entradas -
            despesas -
            investimentos
    };
}


// =====================================
// NOME DO MÊS
// =====================================

function obterNomeMes() {

    const meses = [
        "Janeiro",
        "Fevereiro",
        "Março",
        "Abril",
        "Maio",
        "Junho",
        "Julho",
        "Agosto",
        "Setembro",
        "Outubro",
        "Novembro",
        "Dezembro"
    ];

    const agora = new Date();

    return meses[agora.getMonth()];
}


// =====================================
// ATUALIZAR SAUDAÇÃO
// =====================================

function atualizarSaudacao() {

    const elemento =
        document.getElementById(
            "saudacaoDashboard"
        );

    if (!elemento) {
        return;
    }

    let nome = "David";

    if (
        typeof Memoria !== "undefined" &&
        typeof Memoria.getPerfil === "function"
    ) {

        const perfil =
            Memoria.getPerfil();

        if (perfil && perfil.nome) {
            nome = perfil.nome;
        }
    }

    const hora =
        new Date().getHours();

    let saudacao;

    if (hora < 12) {
        saudacao = "Bom dia";
    }
    else if (hora < 18) {
        saudacao = "Boa tarde";
    }
    else {
        saudacao = "Boa noite";
    }

    elemento.textContent =
        `${saudacao}, ${nome}! 👋`;
}


// =====================================
// ATUALIZAR DASHBOARD FINANCEIRO
// =====================================

function atualizarDashboardFinanceiro() {

    const resumo =
        calcularResumoFinanceiro();

    const dashSaldo =
        document.getElementById(
            "dashSaldo"
        );

    const dashPatrimonio =
        document.getElementById(
            "dashPatrimonio"
        );

    const dashEntradas =
        document.getElementById(
            "dashEntradas"
        );

    const dashDespesas =
        document.getElementById(
            "dashDespesas"
        );

    const dashInvestimentos =
        document.getElementById(
            "dashInvestimentos"
        );

    if (dashSaldo) {
        dashSaldo.textContent =
            formatarMoeda(
                resumo.saldo
            );
    }

    if (dashPatrimonio) {
        dashPatrimonio.textContent =
            formatarMoeda(
                resumo.patrimonio
            );
    }

    if (dashEntradas) {
        dashEntradas.textContent =
            formatarMoeda(
                resumo.entradas
            );
    }

    if (dashDespesas) {
        dashDespesas.textContent =
            formatarMoeda(
                resumo.despesas
            );
    }

    if (dashInvestimentos) {
        dashInvestimentos.textContent =
            formatarMoeda(
                resumo.investimentos
            );
    }
}


// =====================================
// ATUALIZAR RESUMO DO MÊS
// =====================================

function atualizarResumoMes() {

    const resumo =
        calcularResumoMes();

    const mesAtual =
        document.getElementById(
            "mesAtual"
        );

    const mesEntradas =
        document.getElementById(
            "mesEntradas"
        );

    const mesDespesas =
        document.getElementById(
            "mesDespesas"
        );

    const mesInvestimentos =
        document.getElementById(
            "mesInvestimentos"
        );

    const mesResultado =
        document.getElementById(
            "mesResultado"
        );

    if (mesAtual) {

        mesAtual.textContent =
            `${obterNomeMes()} • ${new Date().getFullYear()}`;
    }

    if (mesEntradas) {

        mesEntradas.textContent =
            formatarMoeda(
                resumo.entradas
            );
    }

    if (mesDespesas) {

        mesDespesas.textContent =
            formatarMoeda(
                resumo.despesas
            );
    }

    if (mesInvestimentos) {

        mesInvestimentos.textContent =
            formatarMoeda(
                resumo.investimentos
            );
    }

    if (mesResultado) {

        mesResultado.textContent =
            formatarMoeda(
                resumo.resultado
            );
    }
}


// =====================================
// ATUALIZAR AGENDA
// =====================================

function atualizarAgendaDashboard() {

    const elemento =
        document.getElementById(
            "dashAgenda"
        );

    if (!elemento) {
        return;
    }

    if (
        typeof Memoria === "undefined" ||
        typeof Memoria.getAgenda !== "function"
    ) {

        elemento.textContent =
            "Nenhum compromisso";

        return;
    }

    const agenda =
        Memoria.getAgenda();

    if (
        !Array.isArray(agenda) ||
        agenda.length === 0
    ) {

        elemento.textContent =
            "Nenhum compromisso";

        return;
    }

    const proximo =
        agenda[0];

    elemento.textContent =
        proximo.titulo ||
        proximo.nome ||
        "Compromisso";
}


// =====================================
// ATUALIZAR TAREFAS
// =====================================

function atualizarTarefasDashboard() {

    const elemento =
        document.getElementById(
            "dashTarefas"
        );

    if (!elemento) {
        return;
    }

    if (
        typeof Memoria === "undefined" ||
        typeof Memoria.getTarefas !== "function"
    ) {

        elemento.textContent = "0";

        return;
    }

    const tarefas =
        Memoria.getTarefas();

    if (!Array.isArray(tarefas)) {

        elemento.textContent = "0";

        return;
    }

    const pendentes =
        tarefas.filter(tarefa => {

            return (
                tarefa.concluida !== true &&
                tarefa.concluido !== true
            );

        });

    elemento.textContent =
        pendentes.length;
}


// =====================================
// ATUALIZAR COMPRAS
// =====================================

function atualizarComprasDashboard() {

    const elemento =
        document.getElementById(
            "dashCompras"
        );

    if (!elemento) {
        return;
    }

    if (
        typeof Memoria === "undefined" ||
        typeof Memoria.getCompras !== "function"
    ) {

        elemento.textContent = "0";

        return;
    }

    const compras =
        Memoria.getCompras();

    if (!Array.isArray(compras)) {

        elemento.textContent = "0";

        return;
    }

    const pendentes =
        compras.filter(item => {

            return (
                item.comprado !== true &&
                item.concluido !== true
            );

        });

    elemento.textContent =
        pendentes.length;
}


// =====================================
// ATUALIZAR LEMBRETES
// =====================================

function atualizarLembretes() {

    const lista =
        document.getElementById(
            "listaLembretes"
        );

    if (!lista) {
        return;
    }

    lista.innerHTML = `
        <p class="sem-dados">
            Nenhum lembrete registrado.
        </p>
    `;
}


// =====================================
// NAVEGAÇÃO DOS CARDS
// =====================================

function configurarCards() {

    const cards =
        document.querySelectorAll(
            ".card"
        );

    cards.forEach(card => {

        card.addEventListener(
            "click",
            () => {

                const pagina =
                    card.dataset.pagina;

                if (pagina) {

                    window.location.href =
                        pagina;
                }

            }
        );

    });
}


// =====================================
// ATUALIZAR TUDO
// =====================================

function atualizarDashboard() {

    atualizarSaudacao();

    atualizarDashboardFinanceiro();

    atualizarResumoMes();

    atualizarAgendaDashboard();

    atualizarTarefasDashboard();

    atualizarComprasDashboard();

    atualizarLembretes();
}


// =====================================
// INICIALIZAÇÃO
// =====================================

document.addEventListener(
    "DOMContentLoaded",
    () => {

        configurarCards();

        atualizarDashboard();

    }
);


// =====================================
// ATUALIZAÇÃO AUTOMÁTICA
// =====================================

window.addEventListener(
    "focus",
    () => {

        atualizarDashboard();

    }
);


console.log(
    "Yarpual Dashboard carregado com sucesso! 🚀"
);