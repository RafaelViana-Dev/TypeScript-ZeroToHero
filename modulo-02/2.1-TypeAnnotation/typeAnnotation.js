"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Type Annotation Variável 
let nome = "Rafael Viana";
console.log(nome);
// Type Annotation Array 
let cidades = ['Araguaína', 'Brasília', 'São Paulo', 'Jericoacoara'];
console.log(cidades);
// Type Annotation Objetos 
let carro;
carro = { nome: 'Fiat UNO', ano: 2002, valor: 20000 };
console.log(carro);
// Type Annotation Function
/*function multiplicarNumero(num1: number, num2: number){
    let resultado;
    resultado = num1 * num2;

    return resultado;
}; */
// Maneira simplificada
function multiplicarNumero(num1, num2) {
    return num1 * num2;
}
console.log(multiplicarNumero(2, 6));
//# sourceMappingURL=typeAnnotation.js.map