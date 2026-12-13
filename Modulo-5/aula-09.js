const profissional1 = {
    nome: "Wandrey",
    profissao: "Webdesigner",
    cidade: "Mineiros",

    apresentar: function() {
        console.log(`Nome: ${this.nome}`);
        console.log(`Profisão: ${this.profissao}`);
        console.log(`Cidade: ${this.cidade}`);
    }
};

const profissional2 = {
    nome: "Ricardo",
    profissao: "Contador",
    cidade: "Uberlândia",

    apresentar: function() {
         console.log(`Nome: ${profissional2.nome}`);
        console.log(`Profisão: ${profissional2.profissao}`);
        console.log(`Cidade: ${profissional2.cidade}`);
    }
};

profissional1.apresentar();
profissional2.apresentar();