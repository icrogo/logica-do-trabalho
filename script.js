let jogadorAtual = "X";
let tabuleiro = ["", "", "", "", "", "", "", "", ""];
let jogoAtivo = true;

const celulas = document.querySelectorAll(".celula");
const status = document.getElementById("status");

const combinacoesVitoria = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

celulas.forEach((celula) => {
  celula.addEventListener("click", clicarCelula);
});

function clicarCelula() {
  const index = this.getAttribute("data-index");

  if (tabuleiro[index] !== "" || !jogoAtivo) {
    return;
  }

  tabuleiro[index] = jogadorAtual;
  this.textContent = jogadorAtual;

  verificarVitoria();

  jogadorAtual = jogadorAtual === "X" ? "O" : "X";
  status.textContent = "Vez do jogador " + jogadorAtual;
}

function verificarVitoria() {
  for (let combinacao of combinacoesVitoria) {
    const [a, b, c] = combinacao;

    if (
      tabuleiro[a] &&
      tabuleiro[a] === tabuleiro[b] &&
      tabuleiro[a] === tabuleiro[c]
    ) {
      status.textContent = "Jogador " + jogadorAtual + " venceu!";
      jogoAtivo = false;
      return;
    }
  }

  if (!tabuleiro.includes("")) {
    status.textContent = "Empate!";
    jogoAtivo = false;
  }
}

function reiniciar() {
  tabuleiro = ["", "", "", "", "", "", "", "", ""];
  jogoAtivo = true;
  jogadorAtual = "X";
  status.textContent = "Vez do jogador X";

  celulas.forEach((celula) => (celula.textContent = ""));
}
