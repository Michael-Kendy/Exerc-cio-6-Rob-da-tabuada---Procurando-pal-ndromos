const numberForTheMultiplicationTable = parseFloat(prompt("insira um numero paara ser mutiplicado de 1 a 20:"))
let results = ""


for(let i = 1; i <= 20; i++ ) {
const resultOfTheMultiplication = numberForTheMultiplicationTable * i

results += numberForTheMultiplicationTable + " x " + i + " = " + resultOfTheMultiplication + "\n"


}

alert(results)

const word = prompt("insira uma palavra para verificar se é ou não um palíndromo: ")

let reversedWord = ""


for(let i = word.length -1; i >= 0; i--) {

    reversedWord += word[i]

    
}

 if(word === reversedWord){
        alert(
            "a palavra é  um Palíndromo "
        )
    } else {
       alert(
        " a palavra não é um Palíndromo\n" +
        word + " " + reversedWord 
       ) 
    }


    /*   
    
    dia 4 -

onebitcode -

Estruturas de Repetição: Do While

O do while é muito parecido com o while, porém ele garante que o bloco de código será executado pelo menos uma vez, mesmo que a condição seja falsa.

FAÇA/do{
// ...
}ENQUANTO/while(condição)

curso em video -

anteriormente

window.alert()

window.confirm()

window.prompt()

Variáveis e Tipos Primitivos



comentários 

// uma unica linha

 /* */ /*mais de uma linha de código 

data types 

number 
infinity
NaN

string

boolean

null

undefined

object
array

function

onebitcode - 

Estruturas de Repetição: For

o for também serve para realizar repetições, porem com uma estrutura diferente do while e do do while.

inicialização: expressão executada antes de tudo.

condição: condição semelhante ao while, é testado antes da execução do bloco de repetição

finalização: expressão executada após o bloco de repetição


PARA inicialização; condição; finalização FAÇA alguma coisa


sintaxe :

for(inicialização; condição; finalização){
//...
}

const palavra = prompt("Informe uma palavra:")
let palavraInvertida = ""

for (let i = palavra.length - 1; i >= 0;i--){
    //eu quero que noso for comece executando a ultima  posição da palavra
    //ate quando isso vai executar? ate chegar em ero, enquanto o i for maior ou igual a zero, ele vai continuar
    // i--, que é que eu quero diminuir um desse indice, a gente vai começar no 7 
    palavraInvertida += palavra[i]
    //entao a palavra invertida vai receber a ultima letra,depois ela vai receber a penultima ate chegar na priemira letra no caso zero e isso vai ser feito da direita para esquerda entoa ela baicamente vai ser a palavra ao contrario
}

if (palavra === palavraInvertida) {
  alert(palavra + " é um palíndromo!")
} else {
  alert(palavra + " não é um palíndromo!\n\n" + palavra + " !== " + palavraInvertida)
}

    
    
    
    
    
    
    */