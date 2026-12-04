const r = require("raylib");

const init = (screen) => {
  const positionScale = { x: 0.1, y: 0.05 };
  const sizeScale = { width: 0.8, height: 0.4 };

  const invaderRange = {
    start: {
      x: screen.WIDTH * positionScale.x,
      y: screen.HEIGHT * positionScale.y
    },
    width: screen.WIDTH * sizeScale.width,
    height: screen.HEIGHT * sizeScale.height,
  };

  const invaderConfig = {
    width: 54,
    height: 54,
    gap: 10,
    color: r.GREEN,
    initialVelocity: { x: 0, y: 280 }
  };

  const invaderCount = 20;

  const invaders = create(invaderRange, invaderConfig, invaderCount);

  return invaders;
};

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

const create = (range, config, count) => {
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

const updatetate = (invader) => {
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

const update = (invaders, gapWithinInvaders, dt) => {
  const movingInvaders = invaders.filter(invader => invader.isMoving);

  if (movingInvaders.length > 0) {
    const nearestInvader = findNearestInvader(movingInvaders);

    if (nearestInvader.shape.y > gapWithinInvaders) {
      const randomInvader = pickRandomInvader(invaders);
      updatetate(randomInvader);
    }
  } else {
    const randomInvader = pickRandomInvader(invaders);
    if (randomInvader) { updatetate(randomInvader); }
  }

  moveInvaders(invaders, dt);
  removeInvaders(invaders);
};

const draw = (invaders, texture) => {
  invaders.forEach(invader => {
    r.DrawTexture(
      texture,
      invader.shape.x, invader.shape.y, r.WHITE
    );
  });
};

module.exports = { init, create, update, draw };
