// =====================================
// YARPUAL
// ASSISTENTE PESSOAL LOCAL
// =====================================


// =====================================
// ELEMENTOS DO CHAT
// =====================================

const chat = document.getElementById("chatyarpual");
const abrirChat = document.getElementById("abrirchat");
const fecharChat = document.getElementById("fecharchat");
const inputMensagem = document.getElementById("mensagem");
const enviarMensagem = document.getElementById("enviarMensagem");
const chatMensagens = document.getElementById("chatMensagens");


// =====================================
// ABRIR CHAT
// =====================================

if (abrirChat) {

    abrirChat.addEventListener("click", () => {

        if (chat) {
            chat.classList.add("ativo");
            inputMensagem?.focus();
        }

    });

}


// =====================================
// FECHAR CHAT
// =====================================

if (fecharChat) {

    fecharChat.addEventListener("click", () => {

        if (chat) {
            chat.classList.remove("ativo");
        }

    });

}


// =====================================
// ADICIONAR MENSAGEM NA TELA
// =====================================

function adicionarMensagem(texto, tipo) {

    if (!chatMensagens) {
        return;
    }

    const mensagem = document.createElement("div");

    mensagem.classList.add(
        "mensagem",
        tipo
    );

    mensagem.textContent = texto;

    chatMensagens.appendChild(mensagem);

    chatMensagens.scrollTop =
        chatMensagens.scrollHeight;
}


// =====================================
// SALVAR CONVERSA
// =====================================

function salvarMensagemConversa(texto, autor) {

    if (
        typeof Memoria === "undefined" ||
        typeof Memoria.getConversa !== "function" ||
        typeof Memoria.salvarConversa !== "function"
    ) {
        return;
    }

    const conversa =
        Memoria.getConversa();

    conversa.push({

        autor: autor,

        mensagem: texto,

        data: new Date().toISOString()

    });

    Memoria.salvarConversa(conversa);

}


// =====================================
// OBTER NOME DO USUÁRIO
// =====================================

function obterNomeUsuario() {

    if (
        typeof Memoria !== "undefined" &&
        typeof Memoria.getPerfil === "function"
    ) {

        const perfil =
            Memoria.getPerfil();

        if (
            perfil &&
            perfil.nome
        ) {

            return perfil.nome;

        }

    }

    return "David";
}


// =====================================
// FORMATAR MOEDA
// =====================================

function moeda(valor) {

    return Number(valor || 0).toLocaleString(
        "pt-BR",
        {
            style: "currency",
            currency: "BRL"
        }
    );

}


// =====================================
// OBTER RESUMO FINANCEIRO
// =====================================

function obterResumoFinanceiro() {

    let entradas = 0;
    let despesas = 0;
    let investimentos = 0;

    if (
        typeof Memoria === "undefined" ||
        typeof Memoria.getFinancas !== "function"
    ) {

        return {
            entradas: 0,
            despesas: 0,
            investimentos: 0,
            saldo: 0,
            patrimonio: 0
        };

    }

    const financas =
        Memoria.getFinancas();

    if (!Array.isArray(financas)) {

        return {
            entradas: 0,
            despesas: 0,
            investimentos: 0,
            saldo: 0,
            patrimonio: 0
        };

    }

    financas.forEach(item => {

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
// CONTAR TAREFAS PENDENTES
// =====================================

function contarTarefasPendentes() {

    if (
        typeof Memoria === "undefined" ||
        typeof Memoria.getTarefas !== "function"
    ) {

        return 0;

    }

    const tarefas =
        Memoria.getTarefas();

    if (!Array.isArray(tarefas)) {

        return 0;

    }

    return tarefas.filter(tarefa => {

        return (
            tarefa.concluida !== true &&
            tarefa.concluido !== true
        );

    }).length;

}


// =====================================
// CONTAR COMPRAS PENDENTES
// =====================================

function contarComprasPendentes() {

    if (
        typeof Memoria === "undefined" ||
        typeof Memoria.getCompras !== "function"
    ) {

        return 0;

    }

    const compras =
        Memoria.getCompras();

    if (!Array.isArray(compras)) {

        return 0;

    }

    return compras.filter(item => {

        return (
            item.comprado !== true &&
            item.concluido !== true
        );

    }).length;

}


// =====================================
// OBTER TREINO
// =====================================

function obterTreino() {

    if (
        typeof Memoria !== "undefined" &&
        typeof Memoria.getTreino === "function"
    ) {

        const treino =
            Memoria.getTreino();

        if (
            treino &&
            treino.hoje
        ) {

            return treino.hoje;

        }

    }

    return "Nenhum treino definido";

}


// =====================================
// OBTER CALORIAS
// =====================================

function obterCalorias() {

    if (
        typeof Memoria !== "undefined" &&
        typeof Memoria.getPerfil === "function"
    ) {

        const perfil =
            Memoria.getPerfil();

        if (
            perfil &&
            perfil.calorias
        ) {

            return perfil.calorias;

        }

    }

    return 2250;

}


// =====================================
// ADICIONAR COMPRA
// =====================================

function adicionarCompra(nomeProduto) {

    if (
        typeof Memoria === "undefined" ||
        typeof Memoria.getCompras !== "function" ||
        typeof Memoria.salvarCompras !== "function"
    ) {

        return false;

    }

    const compras =
        Memoria.getCompras();

    compras.push({

        id: Date.now(),

        nome: nomeProduto,

        descricao: nomeProduto,

        comprado: false,

        concluido: false,

        data:
            new Date().toLocaleDateString(
                "pt-BR"
            )

    });

    Memoria.salvarCompras(compras);

    return true;

}


// =====================================
// OBTER PRÓXIMO COMPROMISSO
// =====================================

function obterAgenda() {

    if (
        typeof Memoria === "undefined" ||
        typeof Memoria.getAgenda !== "function"
    ) {

        return null;

    }

    const agenda =
        Memoria.getAgenda();

    if (
        !Array.isArray(agenda) ||
        agenda.length === 0
    ) {

        return null;

    }

    return agenda[0];

}


// =====================================
// NORMALIZAR TEXTO
// =====================================

function normalizarTexto(texto) {

    return texto
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();

}


// =====================================
// INTERPRETAR MENSAGEM
// =====================================

function responderYarpual(mensagem) {

    const texto =
        normalizarTexto(mensagem);

    const nome =
        obterNomeUsuario();


    // =================================
    // SAUDAÇÕES
    // =================================

    if (
        texto === "oi" ||
        texto === "ola" ||
        texto === "oi yarpual" ||
        texto === "ola yarpual" ||
        texto.includes("bom dia") ||
        texto.includes("boa tarde") ||
        texto.includes("boa noite")
    ) {

        return `Olá, ${nome}! 👋

Sou a Yarpual, sua assistente pessoal.

Como posso ajudar você hoje?`;

    }


    // =================================
    // AGRADECIMENTO
    // =================================

    if (
        texto.includes("obrigado") ||
        texto.includes("obrigada") ||
        texto.includes("valeu")
    ) {

        return `Por nada, ${nome}! 😊

Estou aqui para ajudar você.`;

    }


    // =================================
    // MEU NOME
    // =================================

    if (
        texto.includes("meu nome") ||
        texto.includes("quem sou eu") ||
        texto.includes("qual e meu nome")
    ) {

        return `Seu nome é ${nome}. 👤`;

    }


    // =================================
    // SALDO
    // =================================

    if (
        texto.includes("saldo") ||
        texto.includes("quanto tenho") ||
        texto.includes("quanto dinheiro tenho") ||
        texto.includes("dinheiro disponivel") ||
        texto.includes("quanto tenho na conta") ||
        texto.includes("como esta meu dinheiro") ||
        texto.includes("me mostra meu saldo")
    ) {

        const resumo =
            obterResumoFinanceiro();

        return `Seu saldo disponível é ${moeda(resumo.saldo)}. 💰`;

    }


    // =================================
    // ENTRADAS
    // =================================

    if (
        texto.includes("entradas") ||
        texto.includes("entrada") ||
        texto.includes("receitas") ||
        texto.includes("quanto entrou") ||
        texto.includes("quanto recebi") ||
        texto.includes("quanto ganhei")
    ) {

        const resumo =
            obterResumoFinanceiro();

        return `Você tem ${moeda(resumo.entradas)} em entradas. 📥`;

    }


    // =================================
    // DESPESAS
    // =================================

    if (
        texto.includes("despesas") ||
        texto.includes("despesa") ||
        texto.includes("gastos") ||
        texto.includes("gasto") ||
        texto.includes("quanto gastei") ||
        texto.includes("quanto estou gastando")
    ) {

        const resumo =
            obterResumoFinanceiro();

        return `Você tem ${moeda(resumo.despesas)} em despesas. 📤`;

    }


    // =================================
    // INVESTIMENTOS
    // =================================

    if (
        texto.includes("investimentos") ||
        texto.includes("investimento") ||
        texto.includes("quanto investi") ||
        texto.includes("dinheiro investido")
    ) {

        const resumo =
            obterResumoFinanceiro();

        return `Você tem ${moeda(resumo.investimentos)} em investimentos. 📈`;

    }


    // =================================
    // PATRIMÔNIO
    // =================================

    if (
        texto.includes("patrimonio") ||
        texto.includes("quanto vale meu patrimonio") ||
        texto.includes("meu patrimonio")
    ) {

        const resumo =
            obterResumoFinanceiro();

        return `Seu patrimônio calculado atualmente é ${moeda(resumo.patrimonio)}. 🏦`;

    }


    // =================================
    // TAREFAS
    // =================================

    if (
        texto.includes("tarefas") ||
        texto.includes("tarefa") ||
        texto.includes("o que tenho para fazer") ||
        texto.includes("quantas tarefas") ||
        texto.includes("tarefas pendentes") ||
        texto.includes("coisas para fazer")
    ) {

        const quantidade =
            contarTarefasPendentes();

        if (quantidade === 0) {

            return "Você não possui tarefas pendentes. ✅";

        }

        return `Você tem ${quantidade} tarefa(s) pendente(s). ✅`;

    }


    // =================================
    // COMPRAS
    // =================================

    if (
        texto.includes("lista de compras") ||
        texto.includes("compras pendentes") ||
        texto.includes("quantas compras") ||
        texto.includes("o que preciso comprar")
    ) {

        const quantidade =
            contarComprasPendentes();

        if (quantidade === 0) {

            return "Sua lista de compras está vazia. 🛒";

        }

        return `Você tem ${quantidade} item(ns) pendente(s) na lista de compras. 🛒`;

    }


    // =================================
    // ADICIONAR COMPRA
    // =================================

    if (
        texto.startsWith("adicionar ") ||
        texto.startsWith("adicione ") ||
        texto.startsWith("colocar ") ||
        texto.startsWith("coloque ")
    ) {

        let produto = "";

        if (
            texto.startsWith("adicionar ")
        ) {

            produto =
                mensagem.substring(10).trim();

        }
        else if (
            texto.startsWith("adicione ")
        ) {

            produto =
                mensagem.substring(9).trim();

        }
        else if (
            texto.startsWith("colocar ")
        ) {

            produto =
                mensagem.substring(8).trim();

        }
        else if (
            texto.startsWith("coloque ")
        ) {

            produto =
                mensagem.substring(8).trim();

        }

        if (!produto) {

            return "Claro! O que você quer adicionar à lista de compras? 🛒";

        }

        const sucesso =
            adicionarCompra(produto);

        if (sucesso) {

            return `${produto} foi adicionado à sua lista de compras. 🛒✅`;

        }

        return "Não consegui salvar esse item. Tente novamente.";

    }


    // =================================
    // TREINO
    // =================================

    if (
        texto.includes("treino") ||
        texto.includes("treinar") ||
        texto.includes("academia") ||
        texto.includes("o que vou treinar") ||
        texto.includes("qual meu treino")
    ) {

        return `Seu treino definido para hoje é:

🏋️ ${obterTreino()}`;

    }


    // =================================
    // CALORIAS
    // =================================

    if (
        texto.includes("calorias") ||
        texto.includes("caloria") ||
        texto.includes("quantas kcal") ||
        texto.includes("quantas calorias")
    ) {

        return `Seu objetivo atual é de ${obterCalorias()} kcal por dia. 🍽️`;

    }


    // =================================
    // AGENDA
    // =================================

    if (
        texto.includes("agenda") ||
        texto.includes("compromisso") ||
        texto.includes("compromissos") ||
        texto.includes("o que tenho hoje") ||
        texto.includes("qual meu compromisso")
    ) {

        const compromisso =
            obterAgenda();

        if (!compromisso) {

            return "Você não possui compromissos registrados na agenda. 🗓️";

        }

        const titulo =
            compromisso.titulo ||
            compromisso.nome ||
            "Compromisso";

        return `Seu próximo compromisso é:

🗓️ ${titulo}`;

    }


    // =================================
    // AJUDA
    // =================================

    if (
        texto === "ajuda" ||
        texto.includes("o que voce faz") ||
        texto.includes("o que voce consegue fazer") ||
        texto.includes("comandos")
    ) {

        return `Posso ajudar você com:

💰 FINANÇAS
"Qual meu saldo?"
"Quanto gastei?"
"Quanto entrou?"
"Quanto tenho investido?"
"Qual meu patrimônio?"

✅ TAREFAS
"Quantas tarefas tenho?"

🛒 COMPRAS
"Quantas compras tenho?"
"Adicionar leite"
"Coloque arroz na lista"

🗓️ AGENDA
"Qual meu próximo compromisso?"

🏋️ TREINO
"Qual meu treino?"

🍽️ ALIMENTAÇÃO
"Quantas calorias devo consumir?"

👤 PERFIL
"Qual é meu nome?"

Experimente um desses comandos. 🤖`;

    }


    // =================================
    // DESPEDIDA
    // =================================

    if (
        texto === "tchau" ||
        texto === "ate mais" ||
        texto === "ate logo"
    ) {

        return `Até mais, ${nome}! 👋

Estarei aqui quando você precisar. 🤖`;

    }


    // =================================
    // RESPOSTA PADRÃO
    // =================================

    return `Entendi, ${nome}. 🤖

Ainda estou aprendendo a interpretar esse tipo de pedido.

Você pode perguntar, por exemplo:

💰 "Qual meu saldo?"
📥 "Quanto entrou?"
📤 "Quanto gastei?"
📈 "Quanto tenho investido?"
🏦 "Qual meu patrimônio?"
✅ "Quantas tarefas tenho?"
🛒 "Quantas compras estão pendentes?"
🏋️ "Qual meu treino?"
🍽️ "Quantas calorias devo consumir?"
👤 "Qual é meu nome?"
🛒 "Adicionar leite"

Digite "ajuda" para ver todos os comandos.`;

}


// =====================================
// ENVIAR MENSAGEM
// =====================================

function enviar() {

    if (!inputMensagem) {
        return;
    }

    const mensagem =
        inputMensagem.value.trim();

    if (!mensagem) {
        return;
    }


    // =================================
    // MENSAGEM DO USUÁRIO
    // =================================

    adicionarMensagem(
        mensagem,
        "usuario"
    );

    salvarMensagemConversa(
        mensagem,
        "usuario"
    );


    // =================================
    // LIMPAR CAMPO
    // =================================

    inputMensagem.value = "";


    // =================================
    // RESPOSTA DA YARPUAL
    // =================================

    setTimeout(() => {

        const resposta =
            responderYarpual(mensagem);

        adicionarMensagem(
            resposta,
            "yarpual"
        );

        salvarMensagemConversa(
            resposta,
            "yarpual"
        );

    }, 300);

}


// =====================================
// BOTÃO ENVIAR
// =====================================

if (enviarMensagem) {

    enviarMensagem.addEventListener(
        "click",
        enviar
    );

}


// =====================================
// ENTER PARA ENVIAR
// =====================================

if (inputMensagem) {

    inputMensagem.addEventListener(
        "keydown",
        evento => {

            if (evento.key === "Enter") {

                enviar();

            }

        }
    );

}


// =====================================
// CARREGAR MEMÓRIA DA CONVERSA
// =====================================

function carregarConversa() {

    if (
        typeof Memoria === "undefined" ||
        typeof Memoria.getConversa !== "function" ||
        !chatMensagens
    ) {
        return;
    }

    const conversa =
        Memoria.getConversa();

    if (!Array.isArray(conversa)) {
        return;
    }

    conversa.forEach(item => {

        if (
            !item ||
            !item.mensagem
        ) {
            return;
        }

        adicionarMensagem(
            item.mensagem,
            item.autor === "usuario"
                ? "usuario"
                : "yarpual"
        );

    });

}


// =====================================
// INICIALIZAÇÃO
// =====================================

document.addEventListener(
    "DOMContentLoaded",
    () => {

        carregarConversa();

    }
);


console.log(
    "Yarpual IA local carregada com sucesso! 🤖🚀"
);






// =====================================
// 🎙️ YARPUAL FASE 1 - RECONHECIMENTO DE VOZ
// =====================================

document.addEventListener("DOMContentLoaded", () => {

    const botaoVoz = document.getElementById("botaoVoz");
    const campoMensagem = document.getElementById("mensagem");

    if (!botaoVoz || !campoMensagem) return;

    const SpeechRecognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;

    if (!SpeechRecognition) {

        botaoVoz.addEventListener("click", () => {
            alert("Seu navegador não suporta reconhecimento de voz.");
        });

        return;
    }

    const reconhecimento = new SpeechRecognition();

    reconhecimento.lang = "pt-BR";
    reconhecimento.continuous = false;
    reconhecimento.interimResults = false;

    botaoVoz.addEventListener("click", () => {

        try {
            reconhecimento.start();
            botaoVoz.textContent = "🔴";
        } catch (e) {
            console.log("Microfone já está ativo.");
        }

    });

    reconhecimento.onresult = (e) => {

        const texto = e.results[0][0].transcript;

        campoMensagem.value = texto;

        campoMensagem.focus();

        console.log("🎙️ Você disse:", texto);

    };

    reconhecimento.onend = () => {

        botaoVoz.textContent = "🎤";

    };

    reconhecimento.onerror = (e) => {

        botaoVoz.textContent = "🎤";

        if (e.error === "not-allowed") {

            alert("Permita o uso do microfone para utilizar a Yarpual.");

        }

        console.error(e.error);

    };

});