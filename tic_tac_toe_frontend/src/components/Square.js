/**
 * Square Component
 * 
 * Represents a single cell in the Tic Tac Toe game board.
 * Handles click events and displays X or O marks.
 */

// PUBLIC_INTERFACE
/**
 * Creates a Square button element for the game board
 * @param {Object} props - Component properties
 * @param {string|null} props.value - The value to display ('X', 'O', or null)
 * @param {Function} props.onClick - Click handler function
 * @param {boolean} props.isWinning - Whether this square is part of a winning line
 * @param {number} props.index - The index of this square (0-8)
 * @returns {HTMLButtonElement} The square button element
 */
export function Square({ value, onClick, isWinning, index }) {
  const button = document.createElement('button');
  button.className = 'square';
  
  // Add value-specific class
  if (value === 'X') {
    button.classList.add('x');
  } else if (value === 'O') {
    button.classList.add('o');
  }
  
  // Add winning class if this square is part of winning line
  if (isWinning) {
    button.classList.add('winning');
  }
  
  // Set button content
  button.textContent = value || '';
  
  // Disable if already filled
  button.disabled = value !== null;
  
  // Accessibility attributes
  button.setAttribute('aria-label', value ? `Square ${index + 1}: ${value}` : `Square ${index + 1}: empty`);
  button.setAttribute('role', 'button');
  button.setAttribute('tabindex', value ? '-1' : '0');
  
  // Add click handler
  if (!value) {
    button.addEventListener('click', onClick);
    
    // Keyboard accessibility
    button.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onClick();
      }
    });
  }
  
  return button;
}
