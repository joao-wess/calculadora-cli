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

    if(isNaN(num1)) {
      console.log('Por favor insira apenas números')
      console.log('')
      continue
    }

    let num2:number = Number(readline.question('Digite o segundo número: '))

    if(isNaN(num2)) {
      console.log('Por favor insira apenas números válidos')
      console.log('')
      continue
    }else if (op == '/' && num2 == 0){
      console.log('Não é possível fazer divisão por 0(zero)')
      console.log('')
      continue
    }
    
  //resultadoDaConta contém o resultado, ou seja o number
  const resultadoDaConta = realizarConta(num1,num2,op)
  mostrarResultado(resultadoDaConta)
  }
}

perguntasDoUsuario()

function mostrarResultado(resultado:number): void {
  console.log(`O resultado da conta foi -> ${resultado.toFixed(2)}`)
  console.log('')
}

function realizarConta(num1:number,num2:number,op:Operacao):number{
  //operações
  switch(op){
    case '+': return num1 + num2
    case '-': return num1 - num2
    case '*': return num1 * num2
    case '/': return num1 / num2
    default: return 0;
    }
}