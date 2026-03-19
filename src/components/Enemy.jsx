import { useGameStore } from "../store/game.store";

export default function Enemy({ enemy }) {
  const killEnemy = useGameStore((s) => s.killEnemy);

  return (
    <div
      onClick={() => killEnemy(enemy.id)}
      style={{
        position: "absolute",
        left: enemy.x,
        top: enemy.y,
        width: 60,
        height: 60,
        borderRadius: "50%",
        background: "red",
        cursor: "pointer",
      }}
    />
  );
}
