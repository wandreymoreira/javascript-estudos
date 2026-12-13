
const projeto = {
    nome: "Site Institucional",
    cliente: "Carlos Ribeiro",
    valor: 1800,
    status: "Em desenvolvimento",
    responsavel: "Wandrey",
    tecnologia: "JavaScript"
};

const propriedade = "cliente";

delete projeto.responsavel;
delete projeto["tecnologia"];
delete projeto[propriedade];

console.log(projeto.responsavel);
console.log(projeto.tecnologia);
console.log(projeto.cliente);
console.log(projeto);