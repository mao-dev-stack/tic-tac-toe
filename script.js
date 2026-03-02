const cells = document.querySelectorAll(".cell");

let currentPlayer = "◯";
let gameActive = true;

cells.forEach(cell => {
  cell.addEventListener("click", () => {

    if (!gameActive) return;
    if (cell.textContent !== "") return;

    cell.textContent = currentPlayer;

    checkWinner();

    currentPlayer = currentPlayer === "◯" ? "×" : "◯";
  });
});

function checkWinner() {
  const winPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
  ];

  winPatterns.forEach(pattern => {
    const [a, b, c] = pattern;

    if (
      cells[a].textContent !== "" &&
      cells[a].textContent === cells[b].textContent &&
      cells[a].textContent === cells[c].textContent
    ) {
      alert(cells[a].textContent + " の勝ち！");
      gameActive = false;
    }
  });
}