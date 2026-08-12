"use strict";
function multiplicar(numero1, numero2) {
    return numero1 * numero2;
}
function saudar(nome) {
    return "Olá " + nome;
}
const numero1 = document.getElementById("numero1");
const numero2 = document.getElementById("numero2");
const nome = document.getElementById("nome");
const botaoCalcular = document.getElementById("calcular");
const botaoSaudar = document.getElementById("saudar");
const resultadoMultiplicacao = document.getElementById("resultado-multiplicacao");
const resultadoSaudacao = document.getElementById("resultado-saudacao");
botaoCalcular.addEventListener("click", () => {
    const valor1 = Number(numero1.value);
    const valor2 = Number(numero2.value);
    resultadoMultiplicacao.textContent =
        "Resultado: " + multiplicar(valor1, valor2);
});
botaoSaudar.addEventListener("click", () => {
    const valorNome = nome.value.trim();
    resultadoSaudacao.textContent = saudar(valorNome);
});
console.log(multiplicar(5, 4));
console.log(saudar("Bruno"));
