const imprimir = function (dado) {
    console.log("Imprimindo com a função const: " + dado + " é " + typeof dado);
}

let nome = "Almir";
imprimir(nome);
imprimir(25);

const posChamada = function () {
    console.log("Função sem parametros");
}

posChamada();
