import { useGame } from "../context/GameContext";

export default function Hole({ index }) {
  const { moleIndex, whackMole } = useGame();

  return (
    <div className="hole" onClick={() => whackMole(index)}>
      <img src="/hole.png" alt="hole" />
      {moleIndex === index && <img src="/mole.png" className="mole" alt="mole" />}
    </div>
  );
}
