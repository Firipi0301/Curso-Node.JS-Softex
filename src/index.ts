const input = require ('prompt-sync') ({sigint: false});

import * as readline from 'readline';

class Produto {
    constructor(
        public codigo: string,
        public nome: string,
        public preco: number,
        private estoque: number
    ) { }

    exibirProduto(): void {
        console.log(`${this.codigo} - ${this.nome} - R$${this.preco.toFixed(2)} (Estoque: ${this.estoque})`);
    }

    alertaEstoque(): void {
        if (this.estoque <= 4) {
            console.log(`⚠️ Estoque baixo para "${this.nome}" (${this.estoque} unidades)`);
        }
    }
}

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const listaProdutos: Produto[] = [];
let contadorCodigo = 1;

function menu(): void {
    console.log("\n=== MENU ===");
    console.log("1 - Listar todos os produtos");
    console.log("2 - Pesquisar produto");
    console.log("3 - Cadastrar novo produto");
    console.log("4 - Remover produto");
    console.log("5 - Sair");
    console.log("--------------------------");

    rl.question("Escolha uma opção: ", (opcao: string) => {
        switch (opcao.trim()) {
            case "1":
                listarProdutos();
                break;
            case "2":
                pesquisarProduto();
                break;
            case "3":
                cadastrarProduto();
                break;
            case "4":
                removerProduto();
                break;
            case "5":
                console.log("Encerrando o programa...");
                rl.close();
                break;
            default:
                console.log("❌ Opção inválida.");
                menu();
        }
    });
}

function listarProdutos(): void {
    if (listaProdutos.length === 0) {
        console.log("📦 Nenhum produto cadastrado.");
    } else {
        listaProdutos.forEach((p, i) => {
            console.log(`\nProduto ${i + 1}:`);
            p.exibirProduto();
            p.alertaEstoque();
        });
    }
    menu();
}

function pesquisarProduto(): void {
    rl.question("🔍 Digite o nome ou código do produto: ", (entrada: string) => {
        const encontrado = listaProdutos.find(p =>
            p.nome.toLowerCase() === entrada.toLowerCase() ||
            p.codigo.toLowerCase() === entrada.toLowerCase()
        );

        if (encontrado) {
            console.log("\n📌 Produto encontrado:");
            encontrado.exibirProduto();
            encontrado.alertaEstoque();
        } else {
            console.log("❌ Produto não encontrado.");
        }
        menu();
    });
}

function cadastrarProduto(): void {
    const codigo = `P${contadorCodigo.toString().padStart(3, '0')}`;

    rl.question("Nome do produto: ", (nome: string) => {
        rl.question("Preço do produto: ", (precoStr: string) => {
            rl.question("Quantidade em estoque: ", (estoqueStr: string) => {
                const preco = parseFloat(precoStr);
                const estoque = parseInt(estoqueStr);

                if (!isNaN(preco) && !isNaN(estoque) && preco >= 0 && estoque >= 0) {
                    const novoProduto = new Produto(codigo, nome, preco, estoque);
                    listaProdutos.push(novoProduto);
                    contadorCodigo++;
                    console.log(`✅ Produto cadastrado com sucesso! Código gerado: ${codigo}`);
                } else {
                    console.log("❌ Dados inválidos.");
                }
                menu();
            });
        });
    });
}


function removerProduto(): void {
    rl.question("🗑️  Digite o nome ou código do produto que deseja remover: ", (entrada: string) => {
        const index = listaProdutos.findIndex(p =>
            p.nome.toLowerCase() === entrada.toLowerCase() ||
            p.codigo.toLowerCase() === entrada.toLowerCase()
        );

        if (index !== -1) {
            const removido = listaProdutos.splice(index, 1)[0];
            console.log(`✅ Produto "${removido.nome}" removido com sucesso.`);
        } else {
            console.log("❌ Produto não encontrado.");
        }

        menu();
    });
}

menu();
