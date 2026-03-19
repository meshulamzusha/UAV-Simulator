import { useEffect } from "react";
import { useGameStore } from "../store/game.store";
import Enemy from "../components/Enemy";
import HUD from "../components/HUD";

import {
  moveEnemies,
  spawnEnemy,
  checkStageComplete,
} from "../utils/game.utils";

export default function GameScreen() {
  const {
    enemies,
    setEnemies,
    stage,
    enemiesRemaining,
    setStage,
    setEnemiesRemaining,
  } = useGameStore();

  useEffect(() => {
    const interval = setInterval(() => {
      const state = useGameStore.getState();

      const moved = moveEnemies(state.enemies);
      setEnemies(moved);

      const stageResult = checkStageComplete({
        ...state,
        enemies: moved,
      });

      if (stageResult) {
        setStage(stageResult.stage);
        setEnemiesRemaining(stageResult.enemiesRemaining);
      }
    }, 16);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      const state = useGameStore.getState();

      const updated = spawnEnemy(state);
      setEnemies(updated);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ position: "relative", height: "100vh" }}>
      <HUD />

      {enemies.map((enemy) => (
        <Enemy key={enemy.id} enemy={enemy} />
      ))}
    </div>
  );
}
