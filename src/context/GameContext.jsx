import { createContext, useContext, useState } from "react";

const GameContext = createContext();

export function GameProvider({ children }) {
  const [score, setScore] = useState(0);
  const [moleIndex, setMoleIndex] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const totalHoles = 9;

  function startGame() {
    setScore(0);
    setIsPlaying(true);
    moveMole();
  }

  function restartGame() {
    setIsPlaying(false);
  }

  function moveMole() {
    const randomIndex = Math.floor(Math.random() * totalHoles);
    setMoleIndex(randomIndex);
  }

  function whackMole(index) {
    if (index === moleIndex) {
      setScore(prev => prev + 1);
      moveMole();
    }
  }

  return (
    <GameContext.Provider value={{
      score,
      moleIndex,
      isPlaying,
      startGame,
      restartGame,
      whackMole
    }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  return useContext(GameContext);
}
