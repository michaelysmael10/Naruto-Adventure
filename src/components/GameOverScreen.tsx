import React from 'react';
import { RotateCcw, Trophy } from 'lucide-react';

interface GameOverScreenProps {
  score: number;
  onRestart: () => void;
}

const GameOverScreen: React.FC<GameOverScreenProps> = ({ score, onRestart }) => {
  return (
    <div className="absolute inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center">
      <div className="bg-white rounded-2xl p-8 max-w-sm mx-4 text-center shadow-2xl">
        <div className="mb-6">
          <Trophy className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Game Over!</h2>
          <p className="text-gray-600">Your ninja journey has ended</p>
        </div>
        
        <div className="mb-6 p-4 bg-orange-50 rounded-lg">
          <p className="text-sm text-gray-600 mb-1">Final Score</p>
          <p className="text-2xl font-bold text-orange-600">{score} points</p>
        </div>

        <button
          onClick={onRestart}
          className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-6 rounded-lg mx-auto transform hover:scale-105 transition-all duration-200 shadow-lg"
        >
          <RotateCcw className="w-5 h-5" />
          Play Again
        </button>
      </div>
    </div>
  );
};

export default GameOverScreen;