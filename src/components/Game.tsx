import React, { useState, useEffect, useCallback } from 'react';
import GameCanvas from './GameCanvas';
import GameUI from './GameUI';
import GameOverScreen from './GameOverScreen';
import { useGameState } from '../hooks/useGameState';
import { useKeyboardControls } from '../hooks/useKeyboardControls';
import { GAME_CONFIG } from '../utils/gameConfig';

const Game: React.FC = () => {
  const {
    gameState,
    updatePlayerPosition,
    handleCombat,
    collectItem,
    resetGame,
    updateGameLoop
  } = useGameState();

  const [gameStarted, setGameStarted] = useState(false);
  const [showInstructions, setShowInstructions] = useState(true);

  const handleKeyPress = useCallback((key: string) => {
    if (!gameStarted || gameState.gameOver) return;

    const speed = GAME_CONFIG.PLAYER_SPEED;
    const { x, y } = gameState.player.position;

    switch (key) {
      case 'ArrowUp':
      case 'KeyW':
        updatePlayerPosition(x, Math.max(0, y - speed));
        break;
      case 'ArrowDown':
      case 'KeyS':
        updatePlayerPosition(x, Math.min(GAME_CONFIG.CANVAS_HEIGHT - 40, y + speed));
        break;
      case 'ArrowLeft':
      case 'KeyA':
        updatePlayerPosition(Math.max(0, x - speed), y);
        break;
      case 'ArrowRight':
      case 'KeyD':
        updatePlayerPosition(Math.min(GAME_CONFIG.CANVAS_WIDTH - 40, x + speed), y);
        break;
      case 'Space':
        // Attack/Action
        handleCombat();
        break;
    }
  }, [gameStarted, gameState.gameOver, gameState.player.position, updatePlayerPosition, handleCombat]);

  useKeyboardControls(handleKeyPress);

  useEffect(() => {
    if (!gameStarted || gameState.gameOver) return;

    const gameLoop = setInterval(() => {
      updateGameLoop();
    }, 16); // ~60fps

    return () => clearInterval(gameLoop);
  }, [gameStarted, gameState.gameOver, updateGameLoop]);

  const startGame = () => {
    setGameStarted(true);
    setShowInstructions(false);
  };

  const handleRestart = () => {
    resetGame();
    setGameStarted(true);
    setShowInstructions(false);
  };

  if (showInstructions && !gameStarted) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 max-w-md mx-4 text-center shadow-2xl">
          <h1 className="text-4xl font-bold text-orange-600 mb-4">🍃 Naruto Adventure</h1>
          <div className="text-left mb-6 space-y-2">
            <h3 className="font-semibold text-gray-800 mb-2">Controls:</h3>
            <p className="text-sm text-gray-600">• WASD or Arrow Keys - Move</p>
            <p className="text-sm text-gray-600">• Space - Attack/Collect</p>
            <p className="text-sm text-gray-600">• Defeat enemies and collect items!</p>
          </div>
          <button
            onClick={startGame}
            className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-6 rounded-lg transform hover:scale-105 transition-all duration-200 shadow-lg"
          >
            Start Adventure!
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="relative">
        <GameCanvas gameState={gameState} />
        <GameUI gameState={gameState} />
        {gameState.gameOver && (
          <GameOverScreen
            score={gameState.score}
            onRestart={handleRestart}
          />
        )}
      </div>
    </div>
  );
};

export default Game;