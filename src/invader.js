const r = require("raylib");

const createInvader = (start, config, index) => {
  const x = start.x + (config.width + config.gap) * index.col;
  const y = start.y + (config.height + config.gap) * index.row;
  const shape = { x, y, width: config.width, height: config.height };

  const initialVelocity = { ...config.initialVelocity };
  const velocity = { x: 0, y: 0 };

  return {
    shape,
    color: config.color,
    initialVelocity,
    velocity,
    isCollided: false,
    isMoving: false
  };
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

const pickRandomInvader = (invaders) => {
  const index = Math.trunc(Math.random() * invaders.length);
  return invaders[index];
};

const moveInvaders = (invaders, dt) => {
  invaders.forEach((invader) => {
    invader.shape.x += invader.velocity.x * dt;
    invader.shape.y += invader.velocity.y * dt;
  });
};

const updateInvaderState = (invader) => {
  invader.velocity = { ...invader.initialVelocity };
  invader.isMoving = true;
};

const findNearestInvader = (invaders) => {
  return invaders.reduce((previousInvader, currentInvader) => {
    if (previousInvader.shape.y < currentInvader.shape.y) {
      return previousInvader;
    }
    return currentInvader;
  });
};

const removeInvaders = (invaders) => {
  let index = 0;
  while (index < invaders.length) {
    const invader = invaders[index];
    const hasPastScreen = invader.shape.y > r.GetScreenHeight();

    if (invader.isCollided || hasPastScreen) {
      invaders.splice(index, 1);
    }
    index++;
  }
};

const updateInvaders = (invaders, gapWithinInvaders, dt) => {
  const movingInvaders = invaders.filter(invader => invader.isMoving);

  if (movingInvaders.length > 0) {
    const nearestInvader = findNearestInvader(movingInvaders);

    if (nearestInvader.shape.y > gapWithinInvaders) {
      const randomInvader = pickRandomInvader(invaders);
      updateInvaderState(randomInvader);
    }
  } else {
    const randomInvader = pickRandomInvader(invaders);
    if (randomInvader) { updateInvaderState(randomInvader); }
  }

  moveInvaders(invaders, dt);
  removeInvaders(invaders);
};

module.exports = {
  createInvaders,
  updateInvaders,
};
