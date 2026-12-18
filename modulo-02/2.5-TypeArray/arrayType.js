"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Exemplo 1 - Uso de Colchetes
let cores = ['🔵', '🟢', '🔴', '🟡', '🟣'];
console.log(cores[3]);
// Exemplo 2 - Array Object
let cores1 = ['🔵', '🟢', '🔴', '🟡', '🟣'];
console.log(cores1[0]);
// Exemplo 3 - Adicionando mais strings com método 'push'
let idiomas = ['Português', 'Inglês', 'Espanhol', 'Frances'];
console.log(idiomas);
idiomas.push('Russo');
console.log(idiomas);
idiomas.push('Japones');
console.log(idiomas);
// Exemplo 4 - Identificar tamanho do array - método 'length'
let idiomas1 = ['Português', 'Inglês', 'Espanhol', 'Frances'];
console.log(idiomas1.length);
// Exemplo 5 - Exemplo de Array com Spread Operator
let listaNumeros = [1, 2, 3, 4];
console.log(listaNumeros);
listaNumeros = [...listaNumeros, 5, 6, 7, 8];
console.log(listaNumeros);
// Exemplo 6 - Exemplo de Arrat com laço de iteração
let linguagensArray = new Array('JavaScript', 'Python', 'TypeScript');
function funcaoLinguagens(linguagens) {
    for (let i = 0; i < linguagens.length; i++) {
        console.log(linguagens[i]);
    }
    ;
}
;
funcaoLinguagens(linguagensArray);
//# sourceMappingURL=arrayType.js.map