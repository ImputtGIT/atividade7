// Exercício 1: Imprimir mensagem
document.write("<p>Olá, turma! Bem-vindos ao JavaScript</p>");
console.log("Olá, turma! Bem-vindos ao JavaScript");

// Exercício 2: Variáveis e Tipos de Dados
const nome = "João";
const idade = 25;
const gostaDeJS = true;
console.log(nome, idade, gostaDeJS);
console.log(`Olá, ${nome}! Você tem ${idade} anos e é ${gostaDeJS ? "um entusiasta" : "curioso"}.`);

// Exercício 3: Funções
function saudar(nome) {
  return `Olá, ${nome}!`;
}
console.log(saudar("Ana"));

function soma(a, b) {
  return a + b;
}
console.log("Soma 2 + 3 =", soma(2, 3));

// Exercício 4: Condicional com prompt
const resposta = prompt("Você gosta de JavaScript? (sim/não)");
if (resposta && resposta.toLowerCase() === "sim") {
  alert("Que ótimo! JavaScript é incrível.");
} else if (resposta && resposta.toLowerCase() === "não") {
  alert("Uma pena! Quem sabe um dia mude de ideia.");
} else {
  alert("Resposta não reconhecida.");
}

// Exercício 5: Loops
let somaTotal = 0;
for (let i = 1; i <= 10; i++) {
  console.log(i);
  somaTotal += i;
}
console.log("Soma total:", somaTotal);

// Versão com while
let j = 1;
while (j <= 10) {
  console.log(j);
  j++;
}

// Exercício 6: Switch
const cor = prompt("Digite uma cor (vermelho, verde, azul):");
switch (cor && cor.toLowerCase()) {
  case "vermelho":
    alert("Você escolheu vermelho.");
    break;
  case "verde":
    alert("Você escolheu verde.");
    break;
  case "azul":
    alert("Você escolheu azul.");
    break;
  default:
    alert("Cor não reconhecida.");
    break;
}

// Exercício 7: DOM e Eventos
document.getElementById("btnAlterarTexto").addEventListener("click", () => {
  const p = document.getElementById("paragrafo");
  p.textContent = "Texto alterado com sucesso!";
  p.style.color = "blue";
});

// Exercício 8: Criar e Remover Elementos
let elementoAdicionado;

document.getElementById("btnAdicionar").addEventListener("click", () => {
  const container = document.getElementById("container");
  elementoAdicionado = document.createElement("div");
  elementoAdicionado.textContent = "Elemento adicionado!";
  container.appendChild(elementoAdicionado);
});

document.getElementById("btnRemover").addEventListener("click", () => {
  if (elementoAdicionado && elementoAdicionado.parentNode) {
    elementoAdicionado.remove();
  }
});

// Exercício 9: Estilização Dinâmica
const btnEstilizar = document.getElementById("btnEstilizar");
const btnToggle = document.getElementById("btnToggle");
const paragrafo = document.getElementById("paragrafo");

btnEstilizar.addEventListener("click", () => {
  paragrafo.style.fontFamily = "Courier New";
  paragrafo.style.fontSize = "20px";
  paragrafo.style.color = "green";
});

btnToggle.addEventListener("click", () => {
  paragrafo.classList.toggle("hidden");
});

// Exercício 10: Seleção Múltipla
const paragrafos = document.querySelectorAll(".paragrafo-multiplo");
paragrafos.forEach((p, index) => {
  p.textContent += ` (modificado ${index + 1})`;
  p.style.color = "purple";

  // Botão extra para mostrar conteúdo
  const btn = document.createElement("button");
  btn.textContent = "Mostrar conteúdo";
  btn.addEventListener("click", () => {
    alert(p.textContent);
  });
  p.appendChild(btn);
});
