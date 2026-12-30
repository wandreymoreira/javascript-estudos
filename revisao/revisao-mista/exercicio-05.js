
const temBriefing = true; 
const temSinalPago = false;
const clienteVIP = true;

console.log(`Pode iniciar o projeto (precisa dos dois): ${temBriefing && temSinalPago} `);
console.log(`Libera agendamento (basta um): ${temSinalPago || clienteVIP}`);
console.log(`Pagamento pendente (negação): ${!temSinalPago}`);