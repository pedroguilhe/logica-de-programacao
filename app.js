alert('Boas vindas ao jogo do número secreto');

let numeroSecreto = 37;
let chute = Number(prompt('Escolha um número entre 1 e 40'));

if (numeroSecreto == chute) {
    console.log('Isso aí! Você descobriu o número secreto (37)');
}