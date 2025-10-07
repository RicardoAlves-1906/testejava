const idade = 18;
const nome = "João";

console.log(nome.length);
console.log(nome.charAt(0));

if (nome == "Almir") {
    console.log("Seja bem vindo, Almir!");
} else {
    console.log(`Você não é bem vindo ${nome}!`);
}

for (let i = 0; i < nome.length; i++) {
    console.log("Posição " + i + ": " + nome.charAt(i));
}