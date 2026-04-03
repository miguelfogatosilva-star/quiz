let perguntas = [
  {
    texto: "O que é HTML?",
    opcoes: ["Linguagem de programação", "Banco de dados", "Linguagem de marcação", "Sistema"],
    correta: 2
  },
  {
    texto: "Para que serve o CSS?",
    opcoes: ["Lógica", "Estilo", "Banco de dados", "Servidor"],
    correta: 1
  },
  {
    texto: "Qual é usada para programar?",
    opcoes: ["HTML", "CSS", "JavaScript", "TXT"],
    correta: 2
  },
  {
    texto: "Qual símbolo inicia um comentário em JavaScript?",
    opcoes: ["//", "<!--", "**", "##"],
    correta: 0
  },
  {
    texto: "Qual dessas é uma variável válida em JavaScript?",
    opcoes: ["1nome", "nome-usuario", "let nome", "nomeUsuario"],
    correta: 3
  },
  {
    texto: "O que o comando console.log() faz?",
    opcoes: ["Apaga dados", "Mostra no console", "Cria variável", "Fecha o programa"],
    correta: 1
  },
  {
    texto: "Qual tipo de dado é 'texto' em JavaScript?",
    opcoes: ["number", "boolean", "string", "array"],
    correta: 2
  },
  {
    texto: "O que um if faz?",
    opcoes: ["Repete código", "Cria função", "Testa uma condição", "Estiliza página"],
    correta: 2
  },
  {
    texto: "Qual dessas é uma estrutura de repetição?",
    opcoes: ["if", "while", "var", "html"],
    correta: 1
  },
  {
    texto: "O que significa JS?",
    opcoes: ["Java System", "JavaScript", "Just Style", "Json Script"],
    correta: 1
  }
];

let atual = 0;
let pontos = 0;

function mostrarPergunta() {
  let p = perguntas[atual];

  document.getElementById("pergunta").innerText = p.texto;

  document.getElementById("btn0").innerText = p.opcoes[0];
  document.getElementById("btn1").innerText = p.opcoes[1];
  document.getElementById("btn2").innerText = p.opcoes[2];
  document.getElementById("btn3").innerText = p.opcoes[3];
}

function responder(escolha) {
  if (escolha === perguntas[atual].correta) {
    pontos++;
  }

  atual++;

  if (atual < perguntas.length) {
    mostrarPergunta();
  } else {
    document.querySelector(".quiz").innerHTML =
      "<h2>Você acertou " + pontos + " de 10!</h2>";
  }
}

mostrarPergunta();