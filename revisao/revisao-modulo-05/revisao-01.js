const projeto = {
  titulo: "Site Institucional",
  cliente: "Carlos Ribeiro",
  valor: 1800,
  status: "Em andamento",
  "data de entrega": "20/12/2026",
  tecnologias: ["HTML", "CSS", "JavaScript"],
  responsavel: {
    nome: "Wandrey",
    funcao: "Webdesigner"
  }
};
const campo = "status"
projeto.prazo = 15;
projeto.valor = 2100;
projeto.status = "concluído";

delete projeto["data de entrega"]

console.log(projeto.titulo);
console.log(projeto.responsavel.nome);
console.log(projeto.tecnologias[0]);
console.log(projeto["data de entrega"]);
console.log(projeto[campo]);
console.log(projeto);
console.log(projeto["data de entrega"]);

