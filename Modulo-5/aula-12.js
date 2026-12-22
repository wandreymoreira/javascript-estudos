
const projeto = {
    nome: "Landing Page",
    cliente: "Carlos Ribeiro",
    valor: 1500,
    responsavel: "Wandrey",
    status: "Em desenvolvimento",
    tecnologia: "JavaScript"
};

for (let propriedade in projeto) {
    console.log(`${propriedade}: ${projeto[propriedade]}`);
}