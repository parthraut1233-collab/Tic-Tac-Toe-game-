import React from 'react';
import '../styles/GameStatus.css';

const GameStatus = ({ currentPlayer, winner, gameOver }) => {
  let statusMessage = '';
  let statusClass = '';

  if (winner) {
    statusMessage = `Player ${winner.winner} Wins! 🎉`;
    statusClass = 'winner';
  } else if (gameOver) {
    statusMessage = "It's a Draw! 🎲";
    statusClass = 'draw';
  }

  return (
    <div className="game-info">
      <div className="player-status">
        Current Player: <strong>{currentPlayer}</strong>
      </div>
      {statusMessage && (
        <div className={`game-status ${statusClass}`}>
          {statusMessage}
        </div>
      )}
    </div>
  );
};

export default GameStatus;
