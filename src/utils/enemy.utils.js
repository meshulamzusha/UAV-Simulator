const randomPoint = () => ({
  x: Math.random() * window.innerWidth,
  y: Math.random() * (window.innerHeight - 60),
});

export const createEnemy = () => {

  const points = [randomPoint(), randomPoint(), randomPoint()];

  return {
    id: Date.now() + Math.random(),
    x: points[0].x,
    y: points[0].y,
    points,
    targetIndex: 1,
    speed: 2,
  };
};

export const moveEnemy = (enemy) => {
  const target = enemy.points[enemy.targetIndex];

  const dx = target.x - enemy.x;
  const dy = target.y - enemy.y;

  const distance = Math.sqrt(dx * dx + dy * dy);

  if (distance < 2) {
    return {
      ...enemy,
      targetIndex: (enemy.targetIndex + 1) % enemy.points.length,
    };
  }

  const nx = dx / distance;
  const ny = dy / distance;

  return {
    ...enemy,
    x: enemy.x + nx * enemy.speed,
    y: enemy.y + ny * enemy.speed,
  };
};
