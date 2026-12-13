
const projeto = {
    nome: "Landing Page",
    cliente: "Carlos Ribeiro",
    valor: 1200,
    status: "Em desenvolvimento",
    responsavel: "Wandrey"
};

const propriedade = "status";

projeto.valor = 1500;
projeto.status = "Concluído";
projeto.responsavel = "Marcelo";
projeto["cliente"] = "Ricardo Alves";

projeto[propriedade] = "Entregue";

console.log(projeto);
