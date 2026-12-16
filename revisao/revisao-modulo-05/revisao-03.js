
const projetos = [
  { cliente: "Carlos", tipo: "Site institucional", valor: 1800, status: "Concluído" },
  { cliente: "Mariana", tipo: "Landing Page", valor: 1200, status: "Em andamento" },
  { cliente: "Ricardo", tipo: "Site institucional", valor: 2000, status: "Pendente" },
  { cliente: "Fernanda", tipo: "Loja virtual", valor: 3500, status: "Em andamento" }
];

console.log(projetos[1].tipo);

const projetoFernanda = projetos.find(projeto => projeto.cliente === "Fernanda");
console.log(projetoFernanda.status);

const resumoPendentes = projetos
  .filter(projeto => projeto.status !== "Concluído")
  .map(projeto => ({
    cliente: projeto.cliente,
    valor: projeto.valor
  }));

console.log(resumoPendentes);

projetos.forEach(item => {
  console.log(`${item.cliente} - ${item.tipo} (${item.status})`);
});
