/**
 * Main Entry Point
 * 
 * Initializes the Tic Tac Toe application.
 */

import './styles/theme.css';
import './styles/app.css';
import { App } from './App.js';

// Initialize the application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  const app = App();
  app.render();
});

// For hot module replacement during development
if (import.meta.hot) {
  import.meta.hot.accept();
}
