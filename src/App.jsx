import React from 'react';
import { useGameLogic } from './hooks/useGameLogic';
import GameStatus from './components/GameStatus';
import GameBoard from './components/GameBoard';
import GameControls from './components/GameControls';
import StatsDisplay from './components/StatsDisplay';
import './styles/App.css';

function App() {
  const {
    board,
    currentPlayer,
    gameOver,
    winner,
    history,
    stats,
    handleCellClick,
    resetGame,
    undoMove
  } = useGameLogic();

  return (
    <div className="container">
      <header>
        <h1>Tic Tac Toe</h1>
        <p className="subtitle">Two Player Game</p>
      </header>

      <main>
        <GameStatus
          currentPlayer={currentPlayer}
          winner={winner}
          gameOver={gameOver}
        />

        <GameBoard
          board={board}
          winner={winner}
          onCellClick={handleCellClick}
        />

        <GameControls
          onReset={resetGame}
          onUndo={undoMove}
          canUndo={history.length > 0 && !gameOver}
        />

        <StatsDisplay stats={stats} />
      </main>

      <footer>
        <p>Click on any cell to make your move. X goes first!</p>
      </footer>
    </div>
  );
}

export default App;
