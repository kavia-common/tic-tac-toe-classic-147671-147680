# Tic Tac Toe - Ocean Professional Theme

A modern, responsive two-player Tic Tac Toe game built with Vite and vanilla JavaScript.

## Features

- ✨ **Modern UI**: Clean, professional design with Ocean Professional theme
- 🎮 **Two-Player Game**: Local multiplayer gameplay
- 🏆 **Win Detection**: Automatic detection of wins across rows, columns, and diagonals
- 🎯 **Draw Detection**: Identifies draw scenarios when board is full
- ♿ **Accessible**: Keyboard navigation support and ARIA labels
- 📱 **Responsive**: Works seamlessly on desktop, tablet, and mobile devices
- 🎨 **Themed**: Ocean Professional color scheme with blue (#2563EB) and amber (#F59E0B) accents

## Color Scheme

- **Primary**: `#2563EB` (Blue)
- **Secondary/Success**: `#F59E0B` (Amber)
- **Error**: `#EF4444` (Red)
- **Background**: `#f9fafb` (Light Gray)
- **Surface**: `#ffffff` (White)
- **Text**: `#111827` (Dark Gray)

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

### Development

Run the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:3000`

### Build

Create a production build:
```bash
npm run build
```

### Preview

Preview the production build:
```bash
npm run preview
```

## How to Play

1. The game starts with Player X
2. Click on any empty square to place your mark
3. Players alternate turns between X and O
4. First player to get 3 marks in a row (horizontally, vertically, or diagonally) wins
5. If all 9 squares are filled without a winner, the game is a draw
6. Click "New Game" to reset and play again

## Project Structure

```
src/
├── components/
│   └── Square.js          # Square component for game cells
├── styles/
│   ├── theme.css          # Theme variables and global styles
│   └── app.css            # Application-specific styles
├── utils/
│   └── gameLogic.js       # Game logic utilities
├── App.js                 # Main application component
└── main.js                # Entry point
```

## Accessibility

- Keyboard navigation: Use Tab to navigate between squares
- Press Enter or Space to select a square
- Screen reader support with ARIA labels
- Focus indicators for keyboard navigation

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

This project is open source and available under the MIT License.

## Credits

Built with ❤️ using Vite and vanilla JavaScript
Theme: Ocean Professional
