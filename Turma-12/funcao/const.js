const imprimir = function (dado) {
    console.log("imprimindo com a função const:" + dado + "é" + typeof dado);
}

let nome = "ricardo";
imprimir(nome);
imprimir(25);

poschamada();

const poschamada = function() {
    console.log("funcao sem parametros");    
}