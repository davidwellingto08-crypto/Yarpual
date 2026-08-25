// =====================================
// MEMÓRIA DA YARPUAL
// =====================================

const Memoria = {

    // =================================
    // PERFIL
    // =================================

    getPerfil() {

        return JSON.parse(
            localStorage.getItem("perfil")
        ) || {
            nome: "David",
            calorias: 2250
        };
    },

    salvarPerfil(dados) {

        localStorage.setItem(
            "perfil",
            JSON.stringify(dados)
        );
    },


    // =================================
    // AGENDA
    // =================================

    getAgenda() {

        return JSON.parse(
            localStorage.getItem("agenda")
        ) || [];
    },

    salvarAgenda(lista) {

        localStorage.setItem(
            "agenda",
            JSON.stringify(lista)
        );
    },


    // =================================
    // TAREFAS
    // =================================

    getTarefas() {

        return JSON.parse(
            localStorage.getItem("tarefas")
        ) || [];
    },

    salvarTarefas(lista) {

        localStorage.setItem(
            "tarefas",
            JSON.stringify(lista)
        );
    },


    // =================================
    // COMPRAS
    // =================================

    getCompras() {

        return JSON.parse(
            localStorage.getItem("compras")
        ) || [];
    },

    salvarCompras(lista) {

        localStorage.setItem(
            "compras",
            JSON.stringify(lista)
        );
    },


    // =================================
    // FINANÇAS
    // =================================

    getFinancas() {

        const dados = JSON.parse(
            localStorage.getItem("financas")
        );

        if (!dados) {
            return [];
        }


        // =================================
        // NOVO FORMATO
        // =================================

        if (Array.isArray(dados)) {
            return dados;
        }


        // =================================
        // CONVERTER FORMATO ANTIGO
        // =================================

        const movimentacoes = [];


        // =================================
        // ENTRADAS ANTIGAS
        // =================================

        if (Array.isArray(dados.entradas)) {

            dados.entradas.forEach(entrada => {

                const agora = new Date();

                movimentacoes.push({

                    id:
                        entrada.id ||
                        Date.now() +
                        Math.random(),

                    descricao:
                        entrada.descricao ||
                        "Entrada",

                    valor:
                        Number(
                            entrada.valor
                        ) || 0,

                    tipo:
                        "entrada",

                    categoria:
                        entrada.categoria ||
                        "Salário",

                    data:
                        entrada.data ||
                        agora.toLocaleDateString(
                            "pt-BR"
                        ),

                    mes:
                        Number(
                            entrada.mes
                        ) ||
                        agora.getMonth() + 1,

                    ano:
                        Number(
                            entrada.ano
                        ) ||
                        agora.getFullYear()
                });

            });
        }


        // =================================
        // DESPESAS ANTIGAS
        // =================================

        if (Array.isArray(dados.despesas)) {

            dados.despesas.forEach(despesa => {

                const agora = new Date();

                movimentacoes.push({

                    id:
                        despesa.id ||
                        Date.now() +
                        Math.random(),

                    descricao:
                        despesa.descricao ||
                        "Despesa",

                    valor:
                        Number(
                            despesa.valor
                        ) || 0,

                    tipo:
                        "despesa",

                    categoria:
                        despesa.categoria ||
                        "Despesa extra",

                    data:
                        despesa.data ||
                        agora.toLocaleDateString(
                            "pt-BR"
                        ),

                    mes:
                        Number(
                            despesa.mes
                        ) ||
                        agora.getMonth() + 1,

                    ano:
                        Number(
                            despesa.ano
                        ) ||
                        agora.getFullYear()
                });

            });
        }


        // =================================
        // INVESTIMENTOS ANTIGOS
        // =================================

        if (Array.isArray(dados.investimentos)) {

            dados.investimentos.forEach(investimento => {

                const agora = new Date();

                movimentacoes.push({

                    id:
                        investimento.id ||
                        Date.now() +
                        Math.random(),

                    descricao:
                        investimento.descricao ||
                        "Investimento",

                    valor:
                        Number(
                            investimento.valor
                        ) || 0,

                    tipo:
                        "investimento",

                    categoria:
                        investimento.categoria ||
                        "Investimento",

                    data:
                        investimento.data ||
                        agora.toLocaleDateString(
                            "pt-BR"
                        ),

                    mes:
                        Number(
                            investimento.mes
                        ) ||
                        agora.getMonth() + 1,

                    ano:
                        Number(
                            investimento.ano
                        ) ||
                        agora.getFullYear()
                });

            });
        }


        // =================================
        // RETORNAR FORMATO PADRÃO
        // =================================

        return movimentacoes;
    },


    // =================================
    // SALVAR FINANÇAS
    // =================================

    salvarFinancas(dados) {

        if (!Array.isArray(dados)) {

            console.error(
                "Erro: as finanças precisam ser um array."
            );

            return;
        }

        localStorage.setItem(
            "financas",
            JSON.stringify(dados)
        );
    },


    // =================================
    // META PATRIMONIAL
    // =================================

    getMeta() {

        return Number(
            localStorage.getItem(
                "metaPatrimonio"
            )
        ) || 100000;
    },

    salvarMeta(valor) {

        localStorage.setItem(
            "metaPatrimonio",
            Number(valor)
        );
    },


    // =================================
    // TREINO
    // =================================

    getTreino() {

        return JSON.parse(
            localStorage.getItem("treino")
        ) || {
            hoje: "Upper A"
        };
    },

    salvarTreino(dados) {

        localStorage.setItem(
            "treino",
            JSON.stringify(dados)
        );
    },


    // =================================
    // MEMÓRIA DA CONVERSA
    // =================================

    getConversa() {

        return JSON.parse(
            localStorage.getItem(
                "conversaYarpual"
            )
        ) || [];
    },

    salvarConversa(lista) {

        localStorage.setItem(
            "conversaYarpual",
            JSON.stringify(lista)
        );
    },

    limparConversa() {

        localStorage.removeItem(
            "conversaYarpual"
        );
    }

};


// =====================================
// CONFIRMAÇÃO
// =====================================

console.log(
    "Memória da Yarpual carregada! 🧠"
);