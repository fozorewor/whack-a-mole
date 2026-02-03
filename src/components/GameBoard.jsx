import Hole from "./Hole";
import { useGame } from "../context/GameContext";

export default function GameBoard() {
  const { score, restartGame } = useGame();

  return (
    <div className="game">
      <div className="top-bar">
        <div className="score-box">Score: {score}</div>
        <button onClick={restartGame}>Restart</button>
      </div>

      <div className="grid">
        {Array.from({ length: 9 }).map((_, i) => (
          <Hole key={i} index={i} />
        ))}
      </div>
    </div>
  );
}
