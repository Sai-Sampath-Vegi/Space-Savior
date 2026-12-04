const createInvader = (start, config, index) => {
  const x = start.x + (config.width + config.gap) * index.col;
  const y = start.y + (config.height + config.gap) * index.row;
  const shape = { x, y, width: config.width, height: config.height };

  const velocity = { ...config.velocity };

  return { shape, color: config.color, velocity, isCollided: false, };
};

const createInvaders = (range, config, count) => {
  const invaders = [];
  const colsCount = Math.trunc(range.width / (config.width + config.gap));
  const rowsCount = Math.trunc(count / colsCount);

  for (let row = 0; row < rowsCount; row++) {
    for (let col = 0; col < colsCount; col++) {
      const index = { row, col };
      invaders.push(createInvader(range.start, config, index));
    }
  }

  return invaders;
};

module.exports = {
  createInvaders,
};
