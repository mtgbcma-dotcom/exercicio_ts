function multiplicar(numero1: number, numero2: number): number {
    return numero1 * numero2;
}

function saudar(nome: string): string {
    return "Olá " + nome;
}

const numero1 = document.getElementById("numero1") as HTMLInputElement;
const numero2 = document.getElementById("numero2") as HTMLInputElement;
const nome = document.getElementById("nome") as HTMLInputElement;

const botaoCalcular = document.getElementById("calcular") as HTMLButtonElement;
const botaoSaudar = document.getElementById("saudar") as HTMLButtonElement;

const resultadoMultiplicacao = document.getElementById(
    "resultado-multiplicacao"
) as HTMLParagraphElement;

const resultadoSaudacao = document.getElementById(
    "resultado-saudacao"
) as HTMLParagraphElement;

botaoCalcular.addEventListener("click", () => {
    const valor1: number = Number(numero1.value);
    const valor2: number = Number(numero2.value);

    resultadoMultiplicacao.textContent =
        "Resultado: " + multiplicar(valor1, valor2);
});

botaoSaudar.addEventListener("click", () => {
    const valorNome: string = nome.value.trim();

    resultadoSaudacao.textContent = saudar(valorNome);
});

console.log(multiplicar(5, 4));
console.log(saudar("Bruno"));
