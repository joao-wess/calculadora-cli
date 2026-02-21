import * as readline from 'readline-sync'

type Operacao = '+' | '-' | '/' | '*' | 'sair'
const operacoesValidas = ["+", "-", "/", "*", "sair"]

function realizarConta(num1:number,num2:number,op:Operacao):number{
  //operações
  switch(op){
    case '+': return num1 + num2
    case '-': return num1 - num2
    case '*': return num1 * num2
    case '/': 
      if (num2 === 0) throw new Error("DIVISAO_POR_ZERO");
      return num1 / num2;
    default: 
      throw new Error("OPERACAO_INVALIDA");
    }
}

function mostrarResultado(resultado:number): void {
  console.log(`Resultado: ${resultado.toFixed(2)}\n`)
}

function perguntasDoUsuario():void{

  while(true) {
    const entrada = readline.question("Operacao (+, -, *, / ou 'sair'): ").toLowerCase()
    if(!operacoesValidas.includes(entrada)) {
      console.log('Operação inválida. \n');
      continue;
    };
    //perguntas
    const op = entrada as Operacao
    if(op == 'sair') {
      console.log('Encerrando o programa...')
      break
    }

    let num1:number = readline.questionFloat('Digite o primeiro número: ', {
      limitMessage: 'Por favor, insira apenas números.'
    })


    let num2:number = readline.questionFloat('Digite o segundo número: ',{
    limitMessage: 'Por favor, insira apenas números'})
    
    try {
      //resultadoDaConta contém o resultado, ou seja o number
      const resultadoDaConta = realizarConta(num1,num2,op)
      mostrarResultado(resultadoDaConta)
      
    } catch (error: any) {
      if(error.message === "DIVISAO_POR_ZERO"){
        console.log('Erro: não é possível dividir por zero \n')
      } else {
        console.log('Erro: Operação inválida. \n')
      }
    }
  }
}

perguntasDoUsuario()