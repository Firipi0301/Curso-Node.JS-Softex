const input = require('prompt-sync')({sigint:false})

console.log("Soma = +")
console.log("Subtração = -")
console.log("Multiplicação = *")
console.log("Divisão = /\n")

let opcao = input("Digite o símbolo da operação desejada: ");
let a = parseFloat(input("Digite o primeiro número: "));
let b = parseFloat(input("Digite o segundo número: "));


function calculadora(a, b, operador) {
    switch (operador) {
        case "+":
            return a + b;
        case "-":
            return a - b;
        case "*":
            return a * b;
        case "/":
            if (b === 0) {
                return "Erro: não é possível dividir por zero!";
            }
            return (a / b).toFixed(2);
        default:
            return "Operador inválido!";
    }
}

let resultado = calculadora(a, b, opcao);
console.log("Resultado:", resultado);
