const produto =
    document.getElementById("produto");

const quantidade =
    document.getElementById("quantidade");

const adicionarProduto =
    document.getElementById("adicionarProduto");

const listaCompras =
    document.getElementById("listaCompras");

const totalItens =
    document.getElementById("totalItens");

const itensComprados =
    document.getElementById("itensComprados");


let compras =
    JSON.parse(localStorage.getItem("compras")) || [];


// ==============================
// ATUALIZAR LISTA
// ==============================

function atualizarLista() {

    listaCompras.innerHTML = "";

    let comprados = 0;


    compras.forEach((item, index) => {

        if (item.comprado) {
            comprados++;
        }


        listaCompras.innerHTML += `

            <div class="item ${item.comprado ? "concluida" : ""}">

                <h3>
                    ${item.produto}
                </h3>

                <p>
                    Quantidade: ${item.quantidade}
                </p>

                <button
                    onclick="marcarComprado(${index})">

                    ${item.comprado
                        ? "↩️ Desmarcar"
                        : "✅ Comprado"}

                </button>

                <button
                    onclick="removerProduto(${index})">

                    Excluir

                </button>

            </div>

        `;

    });


    totalItens.textContent =
        `${compras.length} ${
            compras.length === 1
                ? "item"
                : "itens"
        }`;


    itensComprados.textContent =
        `${comprados} ${
            comprados === 1
                ? "comprado"
                : "comprados"
        }`;

}


// ==============================
// ADICIONAR PRODUTO
// ==============================

adicionarProduto.addEventListener("click", () => {

    const nome =
        produto.value.trim();

    const qtd =
        Number(quantidade.value);


    if (!nome || qtd <= 0) {

        alert(
            "Digite o produto e a quantidade."
        );

        return;
    }


    compras.push({

        produto: nome,

        quantidade: qtd,

        comprado: false

    });


    localStorage.setItem(
        "compras",
        JSON.stringify(compras)
    );


    produto.value = "";

    quantidade.value = "";


    atualizarLista();

});


// ==============================
// MARCAR COMO COMPRADO
// ==============================

function marcarComprado(index) {

    compras[index].comprado =
        !compras[index].comprado;


    localStorage.setItem(
        "compras",
        JSON.stringify(compras)
    );


    atualizarLista();

}


// ==============================
// EXCLUIR
// ==============================

function removerProduto(index) {

    compras.splice(index, 1);


    localStorage.setItem(
        "compras",
        JSON.stringify(compras)
    );


    atualizarLista();

}


// ==============================
// INICIALIZAÇÃO
// ==============================

atualizarLista();