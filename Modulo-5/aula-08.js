
const projetoSite = {
    cliente: "Carlos Ribeiro",
    tipo: "Site institucional",
    valor: 1800,
    status: "Em desenvolvimento", 
    
    apresentarProjeto: function () {
    console.log(`Cliente: ${this.cliente} | Tipo de projeto: ${this.tipo}`);
  },

  exibirValor: function () {
    console.log(`O valor do projeto é R$ ${this.valor.toFixed(2)}`);
  }
};


projetoSite.apresentarProjeto();
projetoSite.exibirValor();