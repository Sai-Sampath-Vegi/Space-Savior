const r = require("raylib");

const init = (screen) => {
  const positionScale = { x: 0.5, y: 0.85 };

  const spaceshipWidth = 100;
  const spaceship = {
    shape: {
      x: screen.WIDTH * positionScale.x - spaceshipWidth * positionScale.x,
      y: screen.HEIGHT * positionScale.y,
      width: spaceshipWidth,
      height: 100,
    },
    color: r.BROWN,
    velocity: { x: 420, y: 0 },
  };

  return spaceship;
};

const update = (spaceship, screen, dt) => {
  const { shape, velocity } = spaceship;
  const minX = screen.WIDTH * 0.1 - shape.width / 2;
  const maxX = screen.WIDTH * 0.9 - shape.width / 2;

  if (r.IsKeyDown(r.KEY_A) && (shape.x >= minX)) {
    shape.x -= velocity.x * dt;
  }

  if (r.IsKeyDown(r.KEY_D) && (shape.x <= maxX)) {
    shape.x += velocity.x * dt;
  }
};

module.exports = { init, update, };
