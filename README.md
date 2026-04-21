# Tic Tac Toe - Interactive Two Player Game (React)

A modern, fully-featured Tic Tac Toe game built with **React** featuring excellent component architecture, custom hooks for state management, winning detection logic, and a beautiful user interface.

## Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation & Running

```bash
# Install dependencies
npm install

# Start the development server
npm start

# The game will automatically open in your browser at http://localhost:3000
```

### Build for Production

```bash
# Create a production build
npm build

# Output will be in the 'build/' directory
```

## Features

### 🎮 Game Mechanics
- **Two-player gameplay**: X and O players alternate turns
- **State Management**: Complete game state tracking including board, current player, and game status
- **Winning Logic**: Detects all 8 possible winning combinations (rows, columns, diagonals)
- **Draw Detection**: Automatically detects when the board is full with no winner
- **Move History**: Track moves for the undo feature
- **Undo Functionality**: Players can undo their last move (only available during active game)

### ✨ User Interface
- **Modern Design**: Beautiful gradient background with smooth animations
- **Responsive Layout**: Works perfectly on desktop, tablet, and mobile devices
- **Visual Feedback**: 
  - Hover effects on cells
  - Smooth animations for game status changes
  - Winner cells highlighted with special styling
  - Current player indicator
- **Game Status Display**: Clear messages for current player, winner, or draw
- **Score Tracking**: Persistent win/loss/draw statistics saved in browser

### 🎯 Key Features
- ✅ Proper state management with game state object
- ✅ Win detection with all 8 combinations
- ✅ Move validation (prevents overwriting cells)
- ✅ Undo move capability
- ✅ Reset/New Game button
- ✅ Score tracking with localStorage persistence
- ✅ Smooth animations and transitions
- ✅ Mobile responsive design
- ✅ Accessibility friendly

## How to Play

1. **Open the Game**: Open `index.html` in your web browser
2. **Make a Move**: Player X (blue) goes first. Click any empty cell to place your mark
3. **Win**: Get three of your marks in a row (horizontal, vertical, or diagonal)
4. **Undo**: Click the "Undo Move" button to take back your last move
5. **New Game**: Click "New Game" to start a fresh game
6. **Track Stats**: Your wins and draws are automatically saved

## File Structure

```
├── public/
│   └── index.html              # React entry point
├── src/
│   ├── components/
│   │   ├── Cell.jsx            # Individual game cell component
│   │   ├── GameBoard.jsx       # 3x3 grid of cells
│   │   ├── GameStatus.jsx      # Current player & game status display
│   │   ├── GameControls.jsx    # Reset and Undo buttons
│   │   └── StatsDisplay.jsx    # Win/loss statistics tracker
│   ├── hooks/
│   │   └── useGameLogic.js     # Custom hook with all game logic
│   ├── styles/
│   │   ├── index.css          # Global styles
│   │   ├── App.css            # App container styles
│   │   ├── Cell.css           # Cell component styles
│   │   ├── GameBoard.css      # Game board styles
│   │   ├── GameStatus.css     # Game status styles
│   │   ├── GameControls.css   # Controls styles
│   │   └── StatsDisplay.css   # Stats styles
│   ├── App.jsx                # Main app component
│   └── index.js               # React root entry point
├── package.json               # Dependencies and scripts
├── .gitignore                 # Git ignore file
└── README.md                  # This file
```

## Component Architecture

### Components

- **App.jsx** - Root component that manages overall game state and orchestrates components
- **GameStatus** - Displays current player and game result (win/draw)
- **GameBoard** - Renders the 3x3 grid of cells
- **Cell** - Individual cell with click handling and visual states
- **GameControls** - Buttons for starting a new game and undoing moves
- **StatsDisplay** - Shows historical win/loss statistics

### Custom Hook

- **useGameLogic** - Encapsulates all game logic:
  - Board state management
  - Win detection algorithm
  - Draw detection
  - Player turn management
  - Move history for undo functionality
  - Statistics persistence with localStorage

## Previous Version (Vanilla JS)

The vanilla JavaScript version files are still available:
- `index.html` - Original HTML (use `public/index.html` for React version)
- `style.css` - Original CSS (converted to component-based CSS files)
- `script.js` - Original JavaScript logic (now in `useGameLogic` hook)

## Game Rules

- Player X always goes first
- Players alternate turns placing their symbol (X or O)
- First player to get 3 marks in a row wins
- If all 9 cells are filled with no winner, it's a draw
- Stats are saved automatically in your browser

## Winning Combinations

The game detects wins in these 8 combinations:
- **Rows**: Top, Middle, Bottom
- **Columns**: Left, Center, Right
- **Diagonals**: Top-left to bottom-right, Top-right to bottom-left

## Technologies Used

- **React 18**: Component-based UI library with hooks
- **Custom Hooks**: `useGameLogic` for centralized state management
- **HTML5**: Semantic markup in React components
- **CSS3**: Gradients, animations, flexbox, and grid (scoped to components)
- **LocalStorage**: Persistent game statistics
- **React Scripts**: Build tooling and development server

## Browser Compatibility

Works in all modern browsers:
- Chrome/Chromium
- Firefox
- Safari
- Edge

## Future Enhancements

Possible improvements:
- AI opponent mode (Easy, Medium, Hard)
- Game sound effects
- Online multiplayer support
- Game replay feature
- Different board sizes (4x4, 5x5)
- Theme customization

Enjoy playing! 🎮
