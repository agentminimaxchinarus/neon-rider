
import React, { useState, useCallback, useEffect } from 'react';
import { GameState } from './types';
import Game from './components/Game';
import StartScreen from './components/StartScreen';
import GameOverScreen from './components/GameOverScreen';
import NeonRiderLogo from './components/NeonRiderLogo';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.Start);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  useEffect(() => {
    const storedHighScore = localStorage.getItem('neonRiderHighScore');
    if (storedHighScore) {
      setHighScore(parseInt(storedHighScore, 10));
    }
  }, []);

  const startGame = useCallback(() => {
    setScore(0);
    setGameState(GameState.Playing);
  }, []);

  const endGame = useCallback((finalScore: number) => {
    setScore(finalScore);
    if (finalScore > highScore) {
      setHighScore(finalScore);
      localStorage.setItem('neonRiderHighScore', finalScore.toString());
    }
    setGameState(GameState.GameOver);
  }, [highScore]);

  const renderContent = () => {
    switch (gameState) {
      case GameState.Playing:
        return <Game onGameOver={endGame} />;
      case GameState.GameOver:
        return <GameOverScreen score={score} highScore={highScore} onRestart={startGame} />;
      case GameState.Start:
      default:
        return <StartScreen onStart={startGame} highScore={highScore} />;
    }
  };

  return (
    <div className="bg-[#0c0a1a] text-white w-screen h-screen flex flex-col items-center justify-center font-mono overflow-hidden select-none">
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20">
        <NeonRiderLogo />
      </div>
      <div className="w-full h-full flex items-center justify-center">
        {renderContent()}
      </div>
       <div className="absolute bottom-2 text-center text-xs text-cyan-400/50">
        Tap or Press Space to Jump
      </div>
    </div>
  );
};

export default App;
