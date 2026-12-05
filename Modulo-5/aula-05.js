
const projeto = {
    nome: "Site Institucional",
    cliente: "Carlos Ribeiro",
    valor: 1800
};

const novaPropriedade = "tecnologia";

projeto.status = "Em desenvolvimento";
projeto.responsavel = "Wandrey";
projeto.prazo = 12;
projeto["data de entrega"] = "20/12/2026";
projeto[novaPropriedade] = "JavaScript";


console.log(projeto);