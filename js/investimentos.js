// =====================================
// INVESTIMENTOS • YARPUAL
// =====================================


// =====================================
// ELEMENTOS
// =====================================

const nomeInvestimento =
    document.getElementById(
        "nomeInvestimento"
    );

const tipoInvestimento =
    document.getElementById(
        "tipoInvestimento"
    );

const valorInvestido =
    document.getElementById(
        "valorInvestido"
    );

const valorAtualInvestimento =
    document.getElementById(
        "valorAtualInvestimento"
    );

const adicionarInvestimento =
    document.getElementById(
        "adicionarInvestimento"
    );

const totalInvestido =
    document.getElementById(
        "totalInvestido"
    );

const valorAtual =
    document.getElementById(
        "valorAtual"
    );

const resultadoInvestimentos =
    document.getElementById(
        "resultadoInvestimentos"
    );

const listaInvestimentos =
    document.getElementById(
        "listaInvestimentos"
    );


// =====================================
// CARREGAR INVESTIMENTOS
// =====================================

let investimentos =
    JSON.parse(
        localStorage.getItem(
            "investimentos"
        )
    ) || [];


// =====================================
// FORMATAR MOEDA
// =====================================

function formatarMoeda(valor) {

    return Number(valor).toLocaleString(
        "pt-BR",
        {
            style: "currency",
            currency: "BRL"
        }
    );

}


// =====================================
// ATUALIZAR TELA
// =====================================

function atualizarTela() {

    let total = 0;

    let atual = 0;


    listaInvestimentos.innerHTML = "";


    investimentos.forEach(
        (investimento, index) => {

            total += Number(
                investimento.valorInvestido || 0
            );

            atual += Number(
                investimento.valorAtual || 0
            );


            const resultado =
                Number(
                    investimento.valorAtual || 0
                ) -
                Number(
                    investimento.valorInvestido || 0
                );


            listaInvestimentos.innerHTML += `

                <div class="item">

                    <h3>
                        📈
                        ${investimento.nome}
                    </h3>

                    <p>
                        Tipo:
                        <strong>
                            ${investimento.tipo}
                        </strong>
                    </p>

                    <p>
                        Investido:
                        <strong>
                            ${formatarMoeda(
                                investimento.valorInvestido
                            )}
                        </strong>
                    </p>

                    <p>
                        Valor atual:
                        <strong>
                            ${formatarMoeda(
                                investimento.valorAtual
                            )}
                        </strong>
                    </p>

                    <p>
                        Resultado:
                        <strong>
                            ${formatarMoeda(
                                resultado
                            )}
                        </strong>
                    </p>

                    <button
                        onclick="removerInvestimento(${index})"
                    >
                        Excluir
                    </button>

                </div>

            `;

        }
    );


    const resultadoTotal =
        atual - total;


    totalInvestido.textContent =
        formatarMoeda(total);


    valorAtual.textContent =
        `Valor atual: ${formatarMoeda(atual)}`;


    resultadoInvestimentos.textContent =
        `Resultado: ${formatarMoeda(
            resultadoTotal
        )}`;

}


// =====================================
// ADICIONAR INVESTIMENTO
// =====================================

adicionarInvestimento.addEventListener(
    "click",
    () => {

        const nome =
            nomeInvestimento.value.trim();

        const tipo =
            tipoInvestimento.value;

        const investido =
            Number(
                valorInvestido.value
            );

        const atual =
            Number(
                valorAtualInvestimento.value
            );


        if (
            !nome ||
            !investido ||
            investido <= 0
        ) {

            alert(
                "Preencha o nome e o valor investido corretamente."
            );

            return;

        }


        const novoInvestimento = {

            id: Date.now(),

            nome: nome,

            tipo: tipo,

            valorInvestido:
                investido,

            valorAtual:
                atual > 0
                    ? atual
                    : investido,

            data:
                new Date()
                    .toLocaleDateString(
                        "pt-BR"
                    )

        };


        investimentos.push(
            novoInvestimento
        );


        localStorage.setItem(
            "investimentos",
            JSON.stringify(
                investimentos
            )
        );


        nomeInvestimento.value = "";

        valorInvestido.value = "";

        valorAtualInvestimento.value = "";


        atualizarTela();

    }
);


// =====================================
// EXCLUIR INVESTIMENTO
// =====================================

function removerInvestimento(index) {

    investimentos.splice(
        index,
        1
    );


    localStorage.setItem(
        "investimentos",
        JSON.stringify(
            investimentos
        )
    );


    atualizarTela();

}


// =====================================
// INICIAR
// =====================================

atualizarTela();

console.log(
    "Módulo de investimentos carregado!"
);