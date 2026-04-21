import React from 'react';
import '../styles/Cell.css';

const Cell = ({ value, onClick, isWinnerCell }) => {
  return (
    <div
      className={`cell ${value.toLowerCase()} ${isWinnerCell ? 'winner-cell' : ''}`}
      onClick={onClick}
    >
      {value}
    </div>
  );
};

export default Cell;
