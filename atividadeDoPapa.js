const input = require('prompt-sync')({sigint:false})

console.log("== cadastro dos 5 papas ==")

let cardeais = []

for(let i = 1; i<= 5; i++){
    let nome = input("Digite o nome do cardeal: ");
    cardeais.push({id: i, nome: nome, votos: 0});
}

console.log("\n ==== Inicio da votação secreta ====")

for(let i = 1; i <= 5; i++){
    console.log("\n Menu de Cardeais:");
    cardeais.forEach((c) => {
        console.log(c.id + "-" + c.nome)
    });

    let voto = parseInt(input("Eleitor " + i + " escolha o número do cardeal: "));

    let escolhido = cardeais.find((c) => c.id === voto);
    if(escolhido){
        escolhido.votos++;
        console.log("Voto registrado com sucesso!");
    }else {
        console.log("Voto invalido");
        i--;
    }
}

console.log("\n===Rersultado da votação===");
cardeais.forEach((c) => {
    console.log(c.nome + " recebeu " + c.votos + " votos.")
});

let eleito = cardeais.find((c) => c.votos >= 4);

if(eleito){
    console.log("\nVivaaaaaa novo papa é " + eleito.nome+ ", com " + eleito.votos + " votos!!")
} else {
    console.log("\nNenhum cardeal obteve os 2/3 necessários (mínimo 4 votos).");
}