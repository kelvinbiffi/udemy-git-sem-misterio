function somar(itens) {
  return itens.reduce((total, item) => total + precos[item], 0);
}

function aplicarDesconto(total) {
  return total >= 50 ? total * 0.9 : total;
}
