function computador (processador) {
    this.processador = processador,
    this.memoria,
    this.armazenamento,

    this.setProcesador = function (valor) {
        this.processador = valor
    }
    this.ligar = function () {
        console.log("Ligando o computador");
    }
};

let notebook = new computador('Intel-i7');

console.log(notebook.processador);
notebook.setProcesador('Intel-i9');
notebook.ligar();
console.log(notebook.processador);