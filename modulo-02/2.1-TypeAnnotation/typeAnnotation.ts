// Type Annotation Variável 
let nome: string = "Rafael Viana";
console.log(nome);

// Type Annotation Array 
let cidades: string[] = ['Araguaína', 'Brasília', 'São Paulo', 'Jericoacoara'];
console.log(cidades);

// Type Annotation Objetos 
let carro: {
    nome: String;
    ano: Number;
    valor: Number;
};

carro = {nome: 'Fiat UNO', ano: 2002, valor: 20000};
console.log(carro);

// Type Annotation Function
    
    /*function multiplicarNumero(num1: number, num2: number){
        let resultado;
        resultado = num1 * num2;

        return resultado;
    }; */
    

    // Maneira simplificada
function multiplicarNumero(num1: number, num2: number){
    return num1 * num2
}

console.log(multiplicarNumero(2, 6));