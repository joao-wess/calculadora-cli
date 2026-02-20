import * as readline from 'readline-sync'

type Operacao = '+' | '-' | '/' | '*' | 'sair'

// const enum Operacao {
//   "+",
//   "-",
//   "/",
//   "*",
//   "sair"
// }

function perguntasDoUsuario():void{

  while(true) {
    //perguntas
    let op:Operacao = readline.question(('Digite a operação(+,-,*,/ ou digite "sair" para encerrar): ')) as Operacao

    if(op == 'sair') {
      console.log('Encerrando o programa...')
      break
    }

    let num1:number = Number(readline.question('Digite o primeiro número: '))

    if(isNaN(num1) == true) {
      console.log('Por favor insira apenas números')
      console.log('')
      continue
    }

    let num2:number = Number(readline.question('Digite o segundo número: '))

    if(isNaN(num2) == true) {
      console.log('Por favor insira apenas números válidos')
      console.log('')
      continue
    }else if (op == '/' && num2 == 0){
      console.log('Não é possível fazer divisão por 0(zero)')
      console.log('')
      continue
    }
    
    realizarConta(num1, num2, op)
  }
}

perguntasDoUsuario()

function mostrarResultado(resultado:number): void {
  console.log(`O resultado da conta foi -> ${resultado.toFixed(2)}`)
  console.log('')
}

function realizarConta(num1:number,num2:number,op:Operacao):void{
  //operações
  switch(op){
    case '+':
      let soma = num1 + num2
      mostrarResultado(soma)
      break;
    
    case '-':
      let subtracao = (num1 - num2)
      mostrarResultado(subtracao)
      break;

    case '*':
      let multiplicacao = (num1 * num2)
      mostrarResultado(multiplicacao)
      break;

    case '/':
      let divisao = (num1 / num2)
      mostrarResultado(divisao)
      break;

    default:
      console.log('Complete apenas com uma das operações acima')
      console.log('')
      break;
    }
}