
const cliente = {
    nome: "Carlos Ribeiro",
    profissao: "Contador",
    cidade: "Mineiros",
    email: "carlos@email.com",
    telefone: undefined
};

const propriedade = "profissao";

console.log("nome" in cliente);
console.log("email" in cliente);
console.log("instagram" in cliente);

if ("telefone" in cliente) {
    console.log("O Cliente possui telefone cadastrado")
} else {
    console.log("O cliente não possui telefone cadastrado");
}
console.log(cliente.telefone === undefined);

console.log(propriedade in cliente);
