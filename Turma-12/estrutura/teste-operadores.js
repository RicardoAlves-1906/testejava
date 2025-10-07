let contador = 0;

incrementar(contador);

function incrementar() {
    console.log("antes do incremento;", contador);
    contador++;
    console.log("pos o incremento;", contador);
}

let decrementar = 10;

function retirarumvalor(contador) {
    console.log("antes de retirada do valor: ", contador);
    contador --;
    console.log("pos o retirada do valor: ", contador);
}

retirarumvalor(decrementar);