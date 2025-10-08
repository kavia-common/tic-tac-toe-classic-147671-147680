/**
 * Game Logic Utilities
 * 
 * Contains helper functions for game state management and winner calculation.
 */

// All possible winning combinations
const WINNING_LINES = [
  [0, 1, 2], // Top row
  [3, 4, 5], // Middle row
  [6, 7, 8], // Bottom row
  [0, 3, 6], // Left column
  [1, 4, 7], // Middle column
  [2, 5, 8], // Right column
  [0, 4, 8], // Diagonal top-left to bottom-right
  [2, 4, 6], // Diagonal top-right to bottom-left
];

// PUBLIC_INTERFACE
/**
 * Calculates the winner of the game
 * @param {Array<string|null>} squares - Array of 9 squares representing the board
 * @returns {Object|null} Object containing winner and winning line, or null if no winner
 */
export function calculateWinner(squares) {
  for (let i = 0; i < WINNING_LINES.length; i++) {
    const [a, b, c] = WINNING_LINES[i];
    
    // Check if all three squares have the same non-null value
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return {
        winner: squares[a],
        line: WINNING_LINES[i]
      };
    }
  }
  
  return null;
}

// PUBLIC_INTERFACE
/**
 * Checks if the game is a draw (board full with no winner)
 * @param {Array<string|null>} squares - Array of 9 squares representing the board
 * @returns {boolean} True if the game is a draw
 */
export function isDraw(squares) {
  return squares.every(square => square !== null);
}

// PUBLIC_INTERFACE
/**
 * Creates an empty game board
 * @returns {Array<null>} Array of 9 null values
 */
export function createEmptyBoard() {
  return Array(9).fill(null);
}
