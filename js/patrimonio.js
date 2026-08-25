const patrimonioTotal =
document.getElementById("patrimonioTotal");

const saldoDisponivel =
document.getElementById("saldoDisponivel");

const investido =
document.getElementById("investido");

const meta =
document.getElementById("meta");

const salvarMeta =
document.getElementById("salvarMeta");

const barra =
document.getElementById("barra");

const percentual =
document.getElementById("percentual");

function moeda(valor){

  return Number(valor).toLocaleString(
    "pt-BR",
    {
      style:"currency",
      currency:"BRL"
    }
  );

}

function atualizar(){

  const financas =
  JSON.parse(localStorage.getItem("financas")) || [];

  const investimentos =
  JSON.parse(localStorage.getItem("investimentos")) || [];

  let saldo = 0;

  financas.forEach(item=>{

    if(item.tipo==="entrada"){
      saldo += Number(item.valor);
    }else{
      saldo -= Number(item.valor);
    }

  });

  const totalInvestido =
  investimentos.reduce(
    (t,i)=>t+Number(i.valorAtual||0),0
  );

  const patrimonio =
  saldo + totalInvestido;

  patrimonioTotal.textContent = moeda(patrimonio);

  saldoDisponivel.textContent =
  "Saldo: " + moeda(saldo);

  investido.textContent =
  "Investido: " + moeda(totalInvestido);

  const metaValor = Memoria.getMeta();

  meta.value = metaValor;

  const porcentagem =
  Math.min((patrimonio/metaValor)*100,100);

  barra.value = porcentagem;

  percentual.textContent =
  porcentagem.toFixed(1)+"% da meta";

}

  const totalInvestido =
  investimentos.reduce(
    (t,i)=>t+Number(i.valorAtual||0),0
  );

  const patrimonio =
  saldo+totalInvestido;

  patrimonioTotal.textContent=moeda(patrimonio);

  saldoDisponivel.textContent=
  "Saldo: "+moeda(saldo);

  investido.textContent=
  "Investido: "+moeda(totalInvestido);

  const metaValor=
  Number(localStorage.getItem("metaPatrimonio"))||0;

  meta.value=metaValor||"";

  if(metaValor>0){

    const p=Math.min((patrimonio/metaValor)*100,100);

    barra.value=p;

    percentual.textContent=
    p.toFixed(1)+"% da meta";

  }



salvarMeta.addEventListener("click",()=>{

  Memoria.salvarMeta(
    Number(meta.value)
  );

  atualizar();

});