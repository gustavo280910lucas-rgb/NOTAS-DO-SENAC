// Projeto: Calculadora de Notas

let nome = prompt("Qual é o nome do aluno?");
let nota1Str = prompt(`Olá, ${nome}! Digite a primeira nota:`);
let nota2Str = prompt("Digite a segunda nota:");

let nota1 = Number(nota1Str.replace(",", "."));
let nota2 = Number(nota2Str.replace(",", "."));

console.log("Aluno:", nome);
console.log("Nota 1:", nota1);
console.log("Nota 2:", nota2);

let media = (nota1 + nota2) / 2;
let mediaFormatada = media.toFixed(1);

let classificacao;

if (media < 6) {
    classificacao = "Reprovado";
} else if (media < 8) {
    classificacao = "Recuperação";
} else {
    classificacao = "Aprovado";
}

console.log("Média:", mediaFormatada);
console.log("Situação:", classificacao);

alert(
`Aluno: ${nome}
Média: ${mediaFormatada}
Situação: ${classificacao}`
);