import React, { useRef, useEffect } from 'react';
import { GameState } from '../types/gameTypes';
import { drawPlayer, drawEnemies, drawItems, drawParticles, drawBackground } from '../utils/gameRenderer';

interface GameCanvasProps {
  gameState: GameState;
}

const GameCanvas: React.FC<GameCanvasProps> = ({ gameState }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw game elements
    drawBackground(ctx, canvas.width, canvas.height);
    drawItems(ctx, gameState.items);
    drawEnemies(ctx, gameState.enemies);
    drawPlayer(ctx, gameState.player);
    drawParticles(ctx, gameState.particles);

  }, [gameState]);

  return (
    <canvas
      ref={canvasRef}
      width={800}
      height={600}
      className="border-4 border-orange-400 rounded-lg shadow-2xl bg-gradient-to-b from-green-300 to-green-500"
    />
  );
};

export default GameCanvas;