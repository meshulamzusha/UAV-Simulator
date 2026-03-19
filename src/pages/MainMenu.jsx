import { useNavigate } from "react-router-dom";
import { useGameStore } from "../store/game.store";
import { useState } from "react";

export default function MainMenu() {
  const navigate = useNavigate();
  const setMaxEnemies = useGameStore((s) => s.setMaxEnemies);
  const startGame = useGameStore((s) => s.startGame);

  const [value, setValue] = useState(10);

  const handleStart = () => {
    setMaxEnemies(Number(value));
    startGame();
    navigate("/game");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>UAV Simulator</h1>

      <div>
        <label>Max Enemies On Screen:</label>
        <br />
        <input
          type="number"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
      </div>

      <button onClick={handleStart} style={{ marginTop: "20px" }}>
        Start Game
      </button>
    </div>
  );
}
