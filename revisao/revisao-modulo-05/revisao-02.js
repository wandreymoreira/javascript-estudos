
const orcamento = {
  cliente: "Mariana Silva",
  servico: "Landing Page",
  valor: 1200,
  status: "Pendente",

  resumo: function() {
    console.log(`Cliente: ${this.cliente} | Serviço: ${this.servico} | Valor: R$ ${this.valor.toFixed(2)} | Status: ${this.status}`);
  },

  aplicarDesconto: function(percentual) {
    this.valor = this.valor - (this.valor * (percentual / 100));
    console.log(`Desconto de ${percentual}% aplicado. Novo valor: R$ ${this.valor.toFixed(2)}`);
  },

  aprovar: function() {
    this.status = "Aprovado";
    console.log(`Orçamento aprovado para ${this.cliente}!`);
  }
};

orcamento.resumo();
orcamento.aplicarDesconto(15);
orcamento.aprovar();
orcamento.resumo();
