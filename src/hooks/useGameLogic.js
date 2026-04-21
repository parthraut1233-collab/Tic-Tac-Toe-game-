import { useState, useCallback } from 'react';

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

export const useGameLogic = () => {
  const [board, setBoard] = useState(Array(9).fill(''));
  const [currentPlayer, setCurrentPlayer] = useState('X');
  const [gameOver, setGameOver] = useState(false);
  const [winner, setWinner] = useState(null);
  const [history, setHistory] = useState([]);
  const [stats, setStats] = useState(() => {
    const saved = localStorage.getItem('tictactoestats');
    return saved ? JSON.parse(saved) : { xWins: 0, oWins: 0, draws: 0 };
  });

  // Check for winner
  const checkWinner = useCallback((currentBoard) => {
    for (let combination of WINNING_COMBINATIONS) {
      const [a, b, c] = combination;
      if (
        currentBoard[a] &&
        currentBoard[a] === currentBoard[b] &&
        currentBoard[a] === currentBoard[c]
      ) {
        return {
          winner: currentBoard[a],
          cells: combination
        };
      }
    }
    return null;
  }, []);

  // Check if board is full
  const isBoardFull = useCallback((currentBoard) => {
    return currentBoard.every(cell => cell !== '');
  }, []);

  // Handle cell click
  const handleCellClick = useCallback((index) => {
    if (board[index] !== '' || gameOver) {
      return;
    }

    // Save to history
    setHistory([...history, { board: [...board], player: currentPlayer }]);

    // Update board
    const newBoard = [...board];
    newBoard[index] = currentPlayer;
    setBoard(newBoard);

    // Check for winner
    const winResult = checkWinner(newBoard);
    if (winResult) {
      setWinner(winResult);
      setGameOver(true);
      const newStats = { ...stats };
      newStats[winResult.winner === 'X' ? 'xWins' : 'oWins']++;
      setStats(newStats);
      localStorage.setItem('tictactoestats', JSON.stringify(newStats));
    } else if (isBoardFull(newBoard)) {
      setGameOver(true);
      const newStats = { ...stats };
      newStats.draws++;
      setStats(newStats);
      localStorage.setItem('tictactoestats', JSON.stringify(newStats));
    } else {
      // Switch player
      setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X');
    }
  }, [board, currentPlayer, gameOver, history, stats, checkWinner, isBoardFull]);

  // Reset game
  const resetGame = useCallback(() => {
    setBoard(Array(9).fill(''));
    setCurrentPlayer('X');
    setGameOver(false);
    setWinner(null);
    setHistory([]);
  }, []);

  // Undo move
  const undoMove = useCallback(() => {
    if (history.length === 0 || gameOver) {
      return;
    }

    const lastMove = history[history.length - 1];
    setHistory(history.slice(0, -1));
    setBoard(lastMove.board);
    setCurrentPlayer(lastMove.player);
  }, [history, gameOver]);

  return {
    board,
    currentPlayer,
    gameOver,
    winner,
    history,
    stats,
    handleCellClick,
    resetGame,
    undoMove
  };
};
