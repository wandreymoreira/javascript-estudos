
const curso = {
    nome: "Desenvolvimento Web",
    instrutor: "Wandrey",
    valor: 477,
    tecnologias: ["HTML", "CSS", "JavaScript"],
    modulos: ["Fundamentos", "Front-end", "projetos"]
};

curso.tecnologias[1] = "Sass";
curso.tecnologias.push("React");


console.log(curso);
console.log(curso.tecnologias[0]);
console.log(curso.tecnologias[1]);
console.log(curso.modulos[2]);
console.log(curso.tecnologias.length);



