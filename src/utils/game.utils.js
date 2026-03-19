import { createEnemy, moveEnemy } from "./enemy.utils";

export const moveEnemies = (enemies) => {
  return enemies.map(moveEnemy);
};

export const spawnEnemy = (state) => {
  if (state.enemies.length < state.maxEnemies && state.enemiesRemaining > 0) {
    return [...state.enemies, createEnemy()];
  }

  return state.enemies;
};

export const checkStageComplete = (state) => {
  if (state.enemiesRemaining === 0 && state.enemies.length === 0) {
    const newStage = state.stage + 1;

    return {
      stage: newStage,
      enemiesRemaining: 5 + (newStage - 1) * 2,
    };
  }

  return null;
};
