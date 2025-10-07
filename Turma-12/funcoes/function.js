function imprimirTipo(dado) {
    console.log("O tipo é da variavel 'numero' é: ", typeof dado);
}

const imprimir = function (dado) {
    console.log("Imprimindo com a função const: " + dado + " é " + typeof dado);
}

const imprimirArrow = () => {
    console.log("Chamando a arrow function");
}

imprimirArrow();
let numero = 25;
//console.log("O tipo é da variavel 'numero' é: ", typeof numero);
imprimirTipo(numero);

numero = "Almir";
imprimirTipo(numero);

numero = false;
imprimirTipo(numero);

numero = undefined;
imprimirTipo(numero);

numero = null;
imprimirTipo(numero);

numero = ["Java", "c#", "Ruby", "Python", "C++"];
imprimirTipo(numero);
imprimir(numero);
