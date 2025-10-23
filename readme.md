# 오목 (Omok) - Korean Five in a Row Game

A modern, responsive implementation of the traditional Korean board game Omok (Five in a Row) built with React and Tailwind CSS.

## Features

- 🎮 Two-player game with customizable player names
- 🎨 Customizable stone colors for each player
- 📱 Fully responsive design (mobile, tablet, desktop)
- 🎯 Automatic win detection
- 📸 Board capture feature (copy to clipboard)
- ✨ Beautiful, modern UI with smooth animations

## Game Rules

- Played on a 15×15 board
- Players alternate placing stones on the board intersections
- First player to get 5 stones in a row wins (horizontal, vertical, or diagonal)

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/omok-game.git
cd omok-game
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Deploy to Vercel

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will auto-detect the Vite settings
6. Click "Deploy"

That's it! Your game will be live in minutes.

## Project Structure

```
omok-game/
├── src/
│   ├── App.jsx          # Main game component
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── index.html           # HTML template
├── package.json         # Dependencies
├── vite.config.js       # Vite configuration
├── tailwind.config.js   # Tailwind configuration
└── postcss.config.js    # PostCSS configuration
```

## Technologies Used

- **React** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **Lucide React** - Icons

## License

MIT License - feel free to use this project for learning or personal use.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Acknowledgments

- Inspired by the traditional Korean game Omok (오목)
- Built with modern web technologies for the best user experience