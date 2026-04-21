// Game State Management
const gameState = {
    board: ['', '', '', '', '', '', '', '', ''],
    currentPlayer: 'X',
    gameOver: false,
    winner: null,
    history: [],
    stats: {
        xWins: 0,
        oWins: 0,
        draws: 0
    }
};

// Winning combinations
const WINNING_COMBINATIONS = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// DOM Elements
const cells = document.querySelectorAll('.cell');
const resetBtn = document.getElementById('resetBtn');
const undoBtn = document.getElementById('undoBtn');
const currentPlayerDisplay = document.getElementById('currentPlayer');
const gameStatusDisplay = document.getElementById('gameStatus');
const xWinsDisplay = document.getElementById('xWins');
const oWinsDisplay = document.getElementById('oWins');
const drawsDisplay = document.getElementById('draws');

// Initialize Game
function initGame() {
    loadStats();
    attachEventListeners();
    updateDisplay();
}

// Attach event listeners to cells
function attachEventListeners() {
    cells.forEach(cell => {
        cell.addEventListener('click', handleCellClick);
    });
    resetBtn.addEventListener('click', resetGame);
    undoBtn.addEventListener('click', undoMove);
}

// Handle cell click
function handleCellClick(e) {
    const cell = e.target;
    const index = parseInt(cell.getAttribute('data-index'));

    // Check if cell is already filled or game is over
    if (gameState.board[index] !== '' || gameState.gameOver) {
        return;
    }

    // Save current state to history for undo
    gameState.history.push({
        board: [...gameState.board],
        currentPlayer: gameState.currentPlayer
    });

    // Make the move
    gameState.board[index] = gameState.currentPlayer;

    // Update cell display
    updateCellDisplay(index);

    // Check for winner
    const winner = checkWinner();
    if (winner) {
        endGame(winner);
    } else if (isBoardFull()) {
        endGame('draw');
    } else {
        // Switch player
        gameState.currentPlayer = gameState.currentPlayer === 'X' ? 'O' : 'X';
        updateDisplay();
    }
}

// Update cell display
function updateCellDisplay(index) {
    const cell = cells[index];
    cell.textContent = gameState.board[index];
    cell.classList.add(gameState.board[index].toLowerCase());
}

// Check for winner
function checkWinner() {
    for (let combination of WINNING_COMBINATIONS) {
        const [a, b, c] = combination;
        if (
            gameState.board[a] &&
            gameState.board[a] === gameState.board[b] &&
            gameState.board[a] === gameState.board[c]
        ) {
            return {
                winner: gameState.board[a],
                cells: combination
            };
        }
    }
    return null;
}

// Check if board is full
function isBoardFull() {
    return gameState.board.every(cell => cell !== '');
}

// End game
function endGame(result) {
    gameState.gameOver = true;

    if (result === 'draw') {
        gameState.stats.draws++;
        gameStatusDisplay.textContent = "It's a Draw! 🎲";
        gameStatusDisplay.classList.add('draw');
    } else {
        const winner = result.winner;
        gameState.winner = winner;
        gameState.stats[winner === 'X' ? 'xWins' : 'oWins']++;

        // Highlight winning cells
        highlightWinnerCells(result.cells);

        gameStatusDisplay.textContent = `Player ${winner} Wins! 🎉`;
        gameStatusDisplay.classList.add('winner');
    }

    updateStats();
    saveStats();
    undoBtn.disabled = true;
}

// Highlight winner cells
function highlightWinnerCells(winnerCells) {
    winnerCells.forEach(index => {
        cells[index].classList.add('winner-cell');
    });
}

// Reset game
function resetGame() {
    gameState.board = ['', '', '', '', '', '', '', '', ''];
    gameState.currentPlayer = 'X';
    gameState.gameOver = false;
    gameState.winner = null;
    gameState.history = [];

    // Clear cell displays
    cells.forEach(cell => {
        cell.textContent = '';
        cell.className = 'cell';
    });

    gameStatusDisplay.textContent = '';
    gameStatusDisplay.className = 'game-status';
    undoBtn.disabled = false;

    updateDisplay();
}

// Undo move
function undoMove() {
    if (gameState.history.length === 0 || gameState.gameOver) {
        return;
    }

    const previousState = gameState.history.pop();
    gameState.board = previousState.board;
    gameState.currentPlayer = previousState.currentPlayer;

    // Redraw board
    cells.forEach((cell, index) => {
        cell.textContent = gameState.board[index];
        cell.className = 'cell';
        if (gameState.board[index]) {
            cell.classList.add(gameState.board[index].toLowerCase());
        }
    });

    gameStatusDisplay.textContent = '';
    gameStatusDisplay.className = 'game-status';
    updateDisplay();
}

// Update display
function updateDisplay() {
    currentPlayerDisplay.innerHTML = `Current Player: <strong>${gameState.currentPlayer}</strong>`;
}

// Update stats display
function updateStats() {
    xWinsDisplay.textContent = gameState.stats.xWins;
    oWinsDisplay.textContent = gameState.stats.draws;
    oWinsDisplay.textContent = gameState.stats.draws;
    drawsDisplay.textContent = gameState.stats.draws;
    oWinsDisplay.textContent = gameState.stats.oWins;
}

// Save stats to localStorage
function saveStats() {
    localStorage.setItem('tictactoestats', JSON.stringify(gameState.stats));
}

// Load stats from localStorage
function loadStats() {
    const savedStats = localStorage.getItem('tictactoestats');
    if (savedStats) {
        gameState.stats = JSON.parse(savedStats);
        updateStats();
    }
}

// Update stats display (corrected)
function updateStats() {
    xWinsDisplay.textContent = gameState.stats.xWins;
    drawsDisplay.textContent = gameState.stats.draws;
    oWinsDisplay.textContent = gameState.stats.oWins;
}

// Initialize the game when page loads
window.addEventListener('DOMContentLoaded', initGame);
