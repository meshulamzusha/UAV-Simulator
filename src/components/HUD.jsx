import { useGameStore } from "../store/game.store";

export default function HUD1() {
  const { stage, enemies, enemiesRemaining } = useGameStore();

  return (
    <div style={{ background: "#222", color: "#fff", padding: "10px" }}>
      Stage: {stage} | Alive: {enemies.length} | Remaining: {enemiesRemaining}
    </div>
  );
}
