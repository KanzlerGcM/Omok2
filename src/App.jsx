import React, { useState, useRef } from 'react';
import { RotateCcw, Play, Camera } from 'lucide-react';

export default function App() {
  const BOARD_SIZE = 15;
  const [gameStarted, setGameStarted] = useState(false);
  const [player1Name, setPlayer1Name] = useState('');
  const [player2Name, setPlayer2Name] = useState('');
  const [player1Color, setPlayer1Color] = useState('#000000');
  const [player2Color, setPlayer2Color] = useState('#FFFFFF');
  const [board, setBoard] = useState(Array(BOARD_SIZE).fill(null).map(() => Array(BOARD_SIZE).fill(null)));
  const [isPlayer1Turn, setIsPlayer1Turn] = useState(true);
  const [winner, setWinner] = useState(null);
  const [winningLine, setWinningLine] = useState([]);
  const boardRef = useRef(null);

  const checkWinner = (row, col, player) => {
    const directions = [
      [0, 1],   // horizontal
      [1, 0],   // vertical
      [1, 1],   // diagonal \
      [1, -1]   // diagonal /
    ];

    for (let [dx, dy] of directions) {
      let count = 1;
      let line = [[row, col]];

      // Check forward
      for (let i = 1; i < 5; i++) {
        const newRow = row + dx * i;
        const newCol = col + dy * i;
        if (newRow >= 0 && newRow < BOARD_SIZE && newCol >= 0 && newCol < BOARD_SIZE && board[newRow][newCol] === player) {
          count++;
          line.push([newRow, newCol]);
        } else {
          break;
        }
      }

      // Check backward
      for (let i = 1; i < 5; i++) {
        const newRow = row - dx * i;
        const newCol = col - dy * i;
        if (newRow >= 0 && newRow < BOARD_SIZE && newCol >= 0 && newCol < BOARD_SIZE && board[newRow][newCol] === player) {
          count++;
          line.unshift([newRow, newCol]);
        } else {
          break;
        }
      }

      if (count >= 5) {
        return line.slice(0, 5);
      }
    }

    return null;
  };

  const handleClick = (row, col) => {
    if (board[row][col] || winner) return;

    const newBoard = board.map(r => [...r]);
    newBoard[row][col] = isPlayer1Turn ? 1 : 2;
    setBoard(newBoard);

    // Temporarily update board for winner check
    const tempBoard = board;
    board[row][col] = isPlayer1Turn ? 1 : 2;
    const winLine = checkWinner(row, col, isPlayer1Turn ? 1 : 2);
    board[row][col] = null; // Reset

    if (winLine) {
      setWinner(isPlayer1Turn ? 1 : 2);
      setWinningLine(winLine);
    } else {
      setIsPlayer1Turn(!isPlayer1Turn);
    }
  };

  const resetGame = () => {
    setBoard(Array(BOARD_SIZE).fill(null).map(() => Array(BOARD_SIZE).fill(null)));
    setIsPlayer1Turn(true);
    setWinner(null);
    setWinningLine([]);
  };

  const startGame = () => {
    if (player1Name.trim() && player2Name.trim()) {
      setGameStarted(true);
    }
  };

  const backToLogin = () => {
    setGameStarted(false);
    resetGame();
  };

  const isWinningCell = (row, col) => {
    return winningLine.some(([r, c]) => r === row && c === col);
  };

  const captureBoard = async () => {
    if (!boardRef.current) return;
    
    try {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const svg = boardRef.current;
      const svgData = new XMLSerializer().serializeToString(svg);
      const img = new Image();
      
      canvas.width = svg.width.baseVal.value;
      canvas.height = svg.height.baseVal.value;
      
      img.onload = async () => {
        ctx.fillStyle = 'white';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0);
        
        canvas.toBlob(async (blob) => {
          try {
            await navigator.clipboard.write([
              new ClipboardItem({ 'image/png': blob })
            ]);
            alert('📸 Board captured! Use Ctrl+V to paste.');
          } catch (err) {
            console.error('Copy error:', err);
            alert('❌ Could not copy image.');
          }
        });
      };
      
      img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)));
    } catch (err) {
      console.error('Capture error:', err);
      alert('❌ Error capturing board.');
    }
  };

  if (!gameStarted) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 p-4 sm:p-8">
        <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 w-full max-w-md">
          <h1 className="text-3xl sm:text-4xl font-bold text-center mb-2 text-gray-800">오목 (Omok)</h1>
          <p className="text-center text-gray-600 mb-6 sm:mb-8 text-sm sm:text-base">Korean Five in a Row Game</p>
          
          <div className="space-y-4 sm:space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Player 1 Name
              </label>
              <input
                type="text"
                value={player1Name}
                onChange={(e) => setPlayer1Name(e.target.value)}
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                placeholder="Enter name..."
              />
              <div className="mt-2 flex items-center gap-2">
                <label className="text-sm font-medium text-gray-700">Stone color:</label>
                <input
                  type="color"
                  value={player1Color}
                  onChange={(e) => setPlayer1Color(e.target.value)}
                  className="w-12 h-10 rounded cursor-pointer border-2 border-gray-300"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Player 2 Name
              </label>
              <input
                type="text"
                value={player2Name}
                onChange={(e) => setPlayer2Name(e.target.value)}
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                placeholder="Enter name..."
              />
              <div className="mt-2 flex items-center gap-2">
                <label className="text-sm font-medium text-gray-700">Stone color:</label>
                <input
                  type="color"
                  value={player2Color}
                  onChange={(e) => setPlayer2Color(e.target.value)}
                  className="w-12 h-10 rounded cursor-pointer border-2 border-gray-300"
                />
              </div>
            </div>

            <button
              onClick={startGame}
              disabled={!player1Name.trim() || !player2Name.trim()}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              <Play size={20} />
              Start Game
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 p-4 sm:p-8">
      <div className="bg-white rounded-2xl shadow-2xl p-4 sm:p-8 w-full max-w-4xl">
        <h1 className="text-2xl sm:text-4xl font-bold text-center mb-1 sm:mb-2 text-gray-800">오목 (Omok)</h1>
        <p className="text-center text-gray-600 mb-4 sm:mb-6 text-xs sm:text-base">Korean Five in a Row Game</p>
        
        <div className="mb-4 sm:mb-6 text-center">
          {winner ? (
            <div className="space-y-2 sm:space-y-3">
              <p className="text-lg sm:text-2xl font-bold text-green-600">
                🎉 {winner === 1 ? player1Name : player2Name} Wins! 🎉
              </p>
              <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 justify-center">
                <button
                  onClick={resetGame}
                  className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold text-sm sm:text-base"
                >
                  <RotateCcw size={18} />
                  New Game
                </button>
                <button
                  onClick={backToLogin}
                  className="px-4 sm:px-6 py-2 sm:py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors font-semibold text-sm sm:text-base"
                >
                  Change Players
                </button>
                <button
                  onClick={captureBoard}
                  className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold text-sm sm:text-base"
                >
                  <Camera size={18} />
                  Capture Board
                </button>
              </div>
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                <span className="text-base sm:text-xl font-semibold text-gray-700">Turn:</span>
                <div 
                  className="w-6 h-6 sm:w-8 sm:h-8 rounded-full border-2 border-gray-400 shadow-lg"
                  style={{ backgroundColor: isPlayer1Turn ? player1Color : player2Color }}
                ></div>
                <span className="text-base sm:text-xl font-semibold text-gray-700">
                  {isPlayer1Turn ? player1Name : player2Name}
                </span>
              </div>
              <button
                onClick={captureBoard}
                className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold text-xs sm:text-sm"
              >
                <Camera size={14} />
                Capture Board
              </button>
            </div>
          )}
        </div>

        <div className="bg-white p-2 sm:p-4 rounded-lg shadow-inner border-2 sm:border-4 border-gray-800 overflow-x-auto">
          <div className="relative inline-block min-w-full">
            <svg 
              ref={boardRef} 
              viewBox={`0 0 ${BOARD_SIZE * 32} ${BOARD_SIZE * 32}`}
              className="w-full h-auto max-w-full"
              style={{ maxHeight: '70vh' }}
            >
              {/* White background */}
              <rect width="100%" height="100%" fill="white" />
              
              {/* Grid lines */}
              {Array.from({ length: BOARD_SIZE }).map((_, i) => (
                <React.Fragment key={`lines-${i}`}>
                  <line
                    x1={16}
                    y1={16 + i * 32}
                    x2={16 + (BOARD_SIZE - 1) * 32}
                    y2={16 + i * 32}
                    stroke="#000000"
                    strokeWidth="1.5"
                  />
                  <line
                    x1={16 + i * 32}
                    y1={16}
                    x2={16 + i * 32}
                    y2={16 + (BOARD_SIZE - 1) * 32}
                    stroke="#000000"
                    strokeWidth="1.5"
                  />
                </React.Fragment>
              ))}

              {/* Clickable areas */}
              {board.map((row, rowIndex) =>
                row.map((cell, colIndex) => (
                  <circle
                    key={`${rowIndex}-${colIndex}`}
                    cx={16 + colIndex * 32}
                    cy={16 + rowIndex * 32}
                    r="14"
                    fill="transparent"
                    className={`${cell || winner ? 'cursor-default' : 'cursor-pointer hover:fill-gray-200'}`}
                    onClick={() => handleClick(rowIndex, colIndex)}
                  />
                ))
              )}

              {/* Stones */}
              {board.map((row, rowIndex) =>
                row.map((cell, colIndex) => {
                  if (!cell) return null;
                  const isWinning = isWinningCell(rowIndex, colIndex);
                  return (
                    <g key={`stone-${rowIndex}-${colIndex}`}>
                      <circle
                        cx={16 + colIndex * 32}
                        cy={16 + rowIndex * 32}
                        r="12"
                        fill={cell === 1 ? player1Color : player2Color}
                        stroke={isWinning ? '#fbbf24' : '#000'}
                        strokeWidth={isWinning ? '3' : '1'}
                        className="drop-shadow-lg"
                      />
                      {isWinning && (
                        <circle
                          cx={16 + colIndex * 32}
                          cy={16 + rowIndex * 32}
                          r="16"
                          fill="none"
                          stroke="#fbbf24"
                          strokeWidth="2"
                          opacity="0.5"
                        />
                      )}
                    </g>
                  );
                })
              )}
            </svg>
          </div>
        </div>

        <div className="mt-4 sm:mt-6 text-center text-xs sm:text-sm text-gray-600">
          <p>🎯 Get 5 stones in a row to win!</p>
          <p className="mt-1">(horizontal, vertical or diagonal)</p>
        </div>
      </div>
    </div>
  );
}