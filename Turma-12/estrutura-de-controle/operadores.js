// Operadores Lógicos

// && = AND = E
// || = OR = OU
// ! = NOT = NÃO

// Operadores de incremento e decremento
// ++ = Incremento
// -- = Decremento

// Operadores de comparação
// == = Igual
// != = Diferente
// === = Estritamente igual
// !== = Estritamente diferente
// > = Maior
// < = Menor
// >= = Maior ou igual
// <= = Menor ou igual

// Operadores Aritiméticos
// + = Soma
// - = Subtração
// * = Multiplicação
// / = Divisão

// Operadores de atribuição
// += = Adição
// -= = Subtração
// *= = Multiplicação
// /= = Divisão


let idadeAlmir = 37;
let idadeJoao = 38;


console.log("Analisando utilizando o &&: ", idadeAlmir >= 18 && idadeJoao< 38);
console.log("Analisando utilizando o ||: ", idadeAlmir >= 18 || idadeJoao< 38);
console.log("Analisando negando a 1 condição ||: ",
     !(idadeAlmir >= 18) || idadeJoao< 38);
console.log("Analisando negando toda condição ||: ",
     !(idadeAlmir >= 18 || idadeJoao< 38));     