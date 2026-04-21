import React from 'react';
import '../styles/GameControls.css';

const GameControls = ({ onReset, onUndo, canUndo }) => {
  return (
    <div className="game-controls">
      <button className="btn btn-primary" onClick={onReset}>
        New Game
      </button>
      <button
        className="btn btn-secondary"
        onClick={onUndo}
        disabled={!canUndo}
      >
        Undo Move
      </button>
    </div>
  );
};

export default GameControls;
