# 🧮 Calculadora CLI - Nível 01

Primeiro passo na trilha de Skill Stacking, este projeto consiste em uma calculadora funcional operando diretamente no terminal. O foco principal foi a migração da mentalidade de script para uma estrutura de Engenharia de Software usando TypeScript.

## 🎯 O que o projeto resolve

Oferece uma interface interativa via linha de comando para operações matemáticas básicas (adição, subtração, multiplicação e divisão), garantindo a integridade dos dados inseridos e tratando erros lógicos comuns.

## 🛠️ Tecnologias Utilizadas

- **Node.js**: Ambiente de execução.
- **TypeScript**: Tipagem estrita e segurança em tempo de desenvolvimento.
- **Readline-sync**: Biblioteca para captura de inputs síncronos no terminal.
- **TSX**: Execução rápida de arquivos TypeScript.

## ⚙️ Instruções de Instalação e Execução

1.  **Instalar dependências:**

    ```bash
    npm install
    ```

2.  **Executar o projeto em modo de desenvolvimento:**
    ```bash
    npm run dev
    ```

## ✨ Funcionalidades

- [x] Operações básicas: `+`, `-`, `*`, `/`.
- [x] Validação de operadores permitidos.
- [x] Tratamento de erro para divisão por zero.
- [x] Loop contínuo de interação até comando de saída (`sair`).
- [x] Formatação de saída numérica (duas casas decimais).

## 🧠 Aprendizados Técnicos

Este nível foi fundamental para estabelecer a base de TypeScript:

- **Union Types e Literal Types:** Criação do tipo `Operacao`, restringindo os comandos aceitos e evitando erros de lógica.
- **Tipagem Estrita:** Aplicação de tipos explícitos em parâmetros e retornos de funções (`number`, `void`).
- **Tratamento de Exceções:** Uso de blocos `try/catch` para capturar erros customizados e evitar que a aplicação quebre abruptamente.
- **Configuração de Ambiente:** Estruturação do `package.json` com scripts de `dev`, `build` e `start`, além da gestão de `@types` como dependências de desenvolvimento.

## 📊 Status do Desafio

✅ Finalizado
