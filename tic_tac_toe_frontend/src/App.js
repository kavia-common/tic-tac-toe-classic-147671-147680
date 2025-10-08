/**
 * Tic Tac Toe Game Application
 * 
 * Main application component that manages game state and renders the UI.
 * Implements a two-player local Tic Tac Toe game with win detection and reset functionality.
 */

import { Square } from './components/Square.js';
import { calculateWinner, isDraw, createEmptyBoard } from './utils/gameLogic.js';

// PUBLIC_INTERFACE
/**
 * Creates and manages the Tic Tac Toe game application
 * @returns {Object} App instance with render and reset methods
 */
export function App() {
  // Game state
  let squares = createEmptyBoard();
  let xIsNext = true;
  let gameOver = false;
  let winnerInfo = null;
  
  /**
   * Handles a square being clicked
   * @param {number} index - Index of the clicked square
   */
  function handleSquareClick(index) {
    // Ignore click if game is over or square is filled
    if (gameOver || squares[index]) {
      return;
    }
    
    // Update the square with current player's mark
    squares[index] = xIsNext ? 'X' : 'O';
    
    // Check for winner
    winnerInfo = calculateWinner(squares);
    
    if (winnerInfo) {
      gameOver = true;
    } else if (isDraw(squares)) {
      gameOver = true;
    } else {
      // Switch player
      xIsNext = !xIsNext;
    }
    
    // Re-render the app
    render();
  }
  
  /**
   * Resets the game to initial state
   */
  function resetGame() {
    squares = createEmptyBoard();
    xIsNext = true;
    gameOver = false;
    winnerInfo = null;
    render();
  }
  
  /**
   * Gets the current game status message
   * @returns {Object} Status message and CSS class
   */
  function getStatus() {
    if (winnerInfo) {
      return {
        text: `🎉 Player ${winnerInfo.winner} Wins!`,
        className: 'winner'
      };
    } else if (gameOver) {
      return {
        text: "It's a Draw!",
        className: 'draw'
      };
    } else {
      return {
        text: `Next Player: ${xIsNext ? 'X' : 'O'}`,
        className: xIsNext ? 'player-x' : 'player-o'
      };
    }
  }
  
  /**
   * Renders the game UI
   */
  function render() {
    const app = document.querySelector('#app');
    app.innerHTML = '';
    
    // Create game container
    const container = document.createElement('div');
    container.className = 'game-container';
    
    // Header
    const header = document.createElement('div');
    header.className = 'game-header';
    
    const title = document.createElement('h1');
    title.className = 'game-title';
    title.textContent = 'Tic Tac Toe';
    
    const subtitle = document.createElement('p');
    subtitle.className = 'game-subtitle';
    subtitle.textContent = 'Ocean Professional Theme';
    
    header.appendChild(title);
    header.appendChild(subtitle);
    
    // Game status
    const statusDiv = document.createElement('div');
    statusDiv.className = 'game-status';
    
    const status = getStatus();
    const statusText = document.createElement('div');
    statusText.className = `status-text ${status.className}`;
    statusText.textContent = status.text;
    
    statusDiv.appendChild(statusText);
    
    // Game board
    const board = document.createElement('div');
    board.className = 'game-board';
    board.setAttribute('role', 'grid');
    board.setAttribute('aria-label', 'Tic Tac Toe game board');
    
    // Create squares
    for (let i = 0; i < 9; i++) {
      const isWinning = winnerInfo && winnerInfo.line.includes(i);
      const square = Square({
        value: squares[i],
        onClick: () => handleSquareClick(i),
        isWinning: isWinning,
        index: i
      });
      board.appendChild(square);
    }
    
    // Controls
    const controls = document.createElement('div');
    controls.className = 'game-controls';
    
    const resetButton = document.createElement('button');
    resetButton.className = 'btn-reset';
    resetButton.textContent = '🔄 New Game';
    resetButton.setAttribute('aria-label', 'Start a new game');
    resetButton.addEventListener('click', resetGame);
    
    controls.appendChild(resetButton);
    
    // Assemble the UI
    container.appendChild(header);
    container.appendChild(statusDiv);
    container.appendChild(board);
    container.appendChild(controls);
    
    app.appendChild(container);
  }
  
  // Return public interface
  return {
    render,
    reset: resetGame
  };
}
