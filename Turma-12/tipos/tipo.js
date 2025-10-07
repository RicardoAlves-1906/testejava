function imprimirTipo(dado) {
    console.log("O tipo da minha variável que tem o valor: " + dado + " é " + typeof dado);
}

let primeiroTipo = "Almir";
imprimirTipo(primeiroTipo);

imprimirTipo(28);

// primeiroTipo = 28;
// console.log(typeof primeiroTipo);

// primeiroTipo = true;
// console.log(typeof primeiroTipo);

// primeiroTipo = { nome: "Almir", idade: 28 };
// console.log(typeof primeiroTipo);

// primeiroTipo = ["JavaScript", "Java", "Python"];
// console.log(typeof primeiroTipo);

// primeiroTipo = null;
// console.log(typeof primeiroTipo);

// primeiroTipo = undefined;
// console.log(typeof primeiroTipo);


// primeiroTipo = 2.2;
// console.log(typeof primeiroTipo);
// let lista = ["JavaScript", { nome: "Almir", idade: 28 }, 20];

let list = ["JavaScript", "Java", "Python", "C#"];
console.log(typeof list);