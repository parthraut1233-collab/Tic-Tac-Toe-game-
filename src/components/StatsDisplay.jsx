import React from 'react';
import '../styles/StatsDisplay.css';

const StatsDisplay = ({ stats }) => {
  return (
    <div className="stats">
      <div className="stat">
        <span className="player-x">X Wins: <strong>{stats.xWins}</strong></span>
      </div>
      <div className="stat">
        <span className="draws">Draws: <strong>{stats.draws}</strong></span>
      </div>
      <div className="stat">
        <span className="player-o">O Wins: <strong>{stats.oWins}</strong></span>
      </div>
    </div>
  );
};

export default StatsDisplay;
