
const projeto = {
    nome: "Site Institucional",
    valor: 1800,
    cliente: {
        nome: "Carlos Ribeiro",
        cidade: "Mineiros"
    }
};

const copiaProjeto = {...projeto, cliente: {...projeto.cliente}};
copiaProjeto.cliente.nome = "Marina Costa";

console.log(projeto.cliente.nome);
console.log(copiaProjeto.cliente.nome);

