let list = ["JavaScript", "Java", "Python", "C#"];


list.push("C++");
for (let i = 0; i <= list.length - 1; i++) {
    swit(list[i]);
}

function swit(key) {
    switch (key) {
        case "JavaScript":
            console.log('É JavaScript nota: 10');
            break;
        case "Java":
            console.log('É Java nota: 9');
            break;
        case "C#":
            console.log('É C# nota: 9.5');
            break;
        default:
            console.log("Qualquer " + key + " outra linguagem é 2");
            break;
    }
}

var nomes = ["Almir", "Jose", "Maria", "Joao"];

let count = 0
while (count < nomes.length) {
    console.log(nomes[count]);
    count++;
}

let posicao = 0
do {
    console.log(nomes[posicao]);
    posicao++;
} while (posicao < nomes.length);

let operacao = true;

operacao ? console.log("Operação verdadeira") : console.log("Operação falsa");

