let pontos = { gato: 0, cachorro: 0, aguia: 0, golfinho: 0 };

// Mostrar a primeira tela
document.getElementById("inicio").style.display = "block";

function iniciarQuiz() {
  document.getElementById("inicio").style.display = "none";
  document.getElementById("pergunta1").style.display = "block";
}

function responder(numPergunta, animal) {
  // Adiciona ponto para o animal escolhido
  pontos[animal]++;

  // Esconde a tela atual
  document.getElementById("pergunta" + numPergunta).style.display = "none";

  // Checa se existe próxima pergunta
  let proxima = numPergunta + 1;
  if (document.getElementById("pergunta" + proxima)) {
    document.getElementById("pergunta" + proxima).style.display = "block";
  } else {
    mostrarResultado();
  }
}

function mostrarResultado() {
  let maior = 0;
  let animalFinal = "";

  for (let animal in pontos) {
    if (pontos[animal] > maior) {
      maior = pontos[animal];
      animalFinal = animal;
    }
  }

  let mensagens = {
    gato: "🐱 Você é um Gato! Independente e cheio de mistério.",
    cachorro: "🐶 Você é um Cachorro! Energia pura e coração enorme.",
    aguia: "🦅 Você é uma Águia! Livre e corajoso.",
    golfinho: "🐬 Você é um Golfinho! Inteligência e alegria."
  };

  document.getElementById("textoResultado").innerText = mensagens[animalFinal];
  document.getElementById("resultado").style.display = "block";
}

function reiniciar() {
  pontos = { gato: 0, cachorro: 0, aguia: 0, golfinho: 0 };
  document.getElementById("resultado").style.display = "none";
  document.getElementById("inicio").style.display = "block";
}
