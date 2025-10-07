let contador = 0;

incrementar(contador);

function incrementar(contador) {
    console.log("Antes do incremento: ", contador);
    contador++;
    console.log("Pós o incremento: ", contador);
}

let decrementar = 10;
function retirarUmValor(contador) {
    console.log("Antes da retirada do valor: ", contador);
    contador--;
    console.log("Pós o retirada do valor: ", contador);
}

retirarUmValor(decrementar);