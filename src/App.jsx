import { GameProvider } from "./context/GameContext";
import Welcome from "./components/Welcome";
import GameBoard from "./components/GameBoard";
import { useGame } from "./context/GameContext";

function GameContent() {
  const { isPlaying } = useGame();
  return isPlaying ? <GameBoard /> : <Welcome />;
}

export default function App() {
  return (
    <GameProvider>
      <GameContent />
    </GameProvider>
  );
}
