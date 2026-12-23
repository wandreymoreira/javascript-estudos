
const projeto = {
    nome: "Landing Page",
    cliente: "Carlos Ribeiro",
    valor: 1500,
    status: "Em desenvolvimento"
};

const projetoAtualizado = { ...projeto, 
    valor: 2000, 
    status: "Concluído"
};

console.log(projetoAtualizado);
console.log(projeto);

