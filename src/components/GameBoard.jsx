import React from 'react';
import Cell from './Cell';
import '../styles/GameBoard.css';

const GameBoard = ({ board, winner, onCellClick }) => {
  const isWinnerCell = (index) => {
    return winner && winner.cells.includes(index);
  };

  return (
    <div className="game-board">
      {board.map((value, index) => (
        <Cell
          key={index}
          value={value}
          onClick={() => onCellClick(index)}
          isWinnerCell={isWinnerCell(index)}
        />
      ))}
    </div>
  );
};

export default GameBoard;
