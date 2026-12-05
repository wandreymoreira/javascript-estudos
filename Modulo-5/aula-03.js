
const cliente = {
    nome: "Carlos Ribeiro",
    empresa: "Alves & Ribeiro",
    cidade: "Mineiros",
    projeto: {
        tipo: "Site institucional",
        valor: 1800,
        status: "Em desenvolvimento"
    },
    contato: {
        email: "carlos@email.com",
        telefone: "64999999999"
    }
};
console.log(`Nome do cliente: ${cliente.nome}`);
console.log(`Nome da empresa: ${cliente.empresa}`);
console.log(`Cidade: ${cliente.cidade}`);
console.log(`Tipo de projeto: ${cliente.projeto.tipo}`);
console.log(`Valor do projeto: R$ ${cliente.projeto.valor}`);
console.log(`Status do projeto: ${cliente.projeto.status}`);
console.log(`E-mail do cliente: ${cliente.contato.email}`);
console.log(`Telefone do cliente: ${cliente.contato.telefone}`);
console.log(`Instagram do cliente: ${cliente.instagram}`);