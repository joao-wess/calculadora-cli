import * as readline from 'readline-sync'

type Operacao = '+' | '-' | '/' | '*' | 'sair'

// const enum Operacao {
//   "+",
//   "-",
//   "/",
//   "*",
//   "sair"
// }

function calcular(): boolean{

  while(true) {
    //perguntas
    let op:Operacao = readline.question(('Digite a operação(+,-,*,/ ou digite "sair" para encerrar): ')) as Operacao

    if(op == 'sair') {
      console.log('Encerrando o programa...')
      return false
    }

    let num1:number = Number(readline.question('Digite o primeiro número: '))

    if(isNaN(num1) == true) {
      console.log('Por favor insira apenas números')
      console.log('')
      continue
    }

    let num2:number = Number(readline.question('Digite o segundo número: '))

    if(isNaN(num2) == true) {
      console.log('Por favor insira apenas números')
      console.log('')
      continue
    }
    
    //operações
    switch(op){
    case '+':
      let soma = num1 + num2
      mostrarResultado(soma)
      break;
    
    case '-':
      let subtracao = Number((num1 - num2).toFixed(2))
      mostrarResultado(subtracao)
      break;

    case '*':
      let multiplicacao = Number((num1 * num2).toFixed(2))
      mostrarResultado(multiplicacao)
      break;

    case '/':
      let divisao = Number((num1 / num2).toFixed(2))
      mostrarResultado(divisao)
      break;

    default:
      console.log('Complete apenas com uma das operações acima')
      console.log('')
      break;
    }
  }
}

calcular()

function mostrarResultado(resultado:number): void {
  console.log(`O resultado da conta foi -> ${resultado}`)
  console.log('')
}