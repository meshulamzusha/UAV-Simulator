import { create } from "zustand";

export const useGameStore = create((set) => ({
  enemies: [],
  stage: 1,
  maxEnemies: 10,
  enemiesRemaining: 5,

  setMaxEnemies: (value) => set({ maxEnemies: value }),

  setEnemies: (enemies) => set({ enemies }),

  setStage: (stage) => set({ stage }),
  
  startGame: () =>
    set({
      stage: 1,
      enemiesAlive: 0,
      enemiesRemaining: 5,
      isGameRunning: true,
    }),

  killEnemy: (id) => {
    set((state) => ({
      enemies: state.enemies.filter((e) => e.id !== id),
      enemiesRemaining: state.enemiesRemaining - 1,
    }));
  },

  setEnemiesRemaining: (value) =>
    set((state) => ({
      enemiesRemaining:
        typeof value === "function" ? value(state.enemiesRemaining) : value,
    })),
}));
