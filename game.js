const WINNING_COMBOS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6],             // diagonals
];

let board = Array(9).fill('');
let currentPlayer = 'X';
let gameOver = false;
let scores = { X: 0, O: 0, draws: 0 };

const cells = document.querySelectorAll('.cell');
const statusEl = document.getElementById('status');
const scoreX = document.getElementById('score-x');
const scoreO = document.getElementById('score-o');
const scoreDraws = document.getElementById('score-draws');

cells.forEach(cell => cell.addEventListener('click', handleClick));
document.getElementById('restart').addEventListener('click', resetGame);
document.getElementById('reset-scores').addEventListener('click', resetScores);

function handleClick(e) {
  const index = +e.target.dataset.index;
  if (gameOver || board[index]) return;

  board[index] = currentPlayer;
  e.target.textContent = currentPlayer;
  e.target.classList.add(currentPlayer.toLowerCase(), 'taken');

  const winner = checkWinner();
  if (winner) {
    highlightWinner(winner.combo);
    scores[currentPlayer]++;
    updateScores();
    statusEl.textContent = `Player ${currentPlayer} wins!`;
    statusEl.classList.add('winner');
    gameOver = true;
  } else if (board.every(cell => cell)) {
    scores.draws++;
    updateScores();
    statusEl.textContent = "It's a draw!";
    statusEl.classList.add('winner');
    gameOver = true;
  } else {
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    statusEl.textContent = `Player ${currentPlayer}'s turn`;
  }
}

function checkWinner() {
  for (const combo of WINNING_COMBOS) {
    const [a, b, c] = combo;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { player: board[a], combo };
    }
  }
  return null;
}

function highlightWinner(combo) {
  combo.forEach(i => cells[i].classList.add('winning'));
}

function updateScores() {
  scoreX.textContent = scores.X;
  scoreO.textContent = scores.O;
  scoreDraws.textContent = scores.draws;
}

function resetGame() {
  board = Array(9).fill('');
  currentPlayer = 'X';
  gameOver = false;
  statusEl.textContent = `Player X's turn`;
  statusEl.classList.remove('winner');
  cells.forEach(cell => {
    cell.textContent = '';
    cell.className = 'cell';
  });
}

function resetScores() {
  scores = { X: 0, O: 0, draws: 0 };
  updateScores();
  resetGame();
}
