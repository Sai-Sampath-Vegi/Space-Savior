const r = require("raylib");

const init = () => ({
  shape: {
    width: 5,
    height: 20,
    roundness: 50,
    segments: 8,
  },
  color: r.WHITE,
  velocity: { x: 0, y: 360 },
});

const createBullet = (config, spaceship) => {
  const { shape: spaceshipShape } = spaceship;
  const x = spaceshipShape.x + spaceshipShape.width / 2;
  const y = spaceshipShape.y + spaceshipShape.height / 2;
  const shape = { ...config.shape, x, y };

  return { ...config, shape, isCollided: false };
};

const addBullet = (bullets, config, spaceship) => {
  bullets.push(createBullet(config, spaceship));
};

const moveBullets = (bullets, dt) => {
  bullets.forEach(((bullet) => {
    bullet.shape.y -= bullet.velocity.y * dt;
  }));
};

const removeBullets = (bullets) => {
  let index = 0;
  while (index < bullets.length) {
    const bullet = bullets[index];
    const hasPastScreen = (bullet.shape.y + bullet.shape.height) < 0;

    if (bullet.isCollided || hasPastScreen) {
      bullets.splice(index, 1);
    }
    index++;
  }
};

const update = (bullets, dt) => {
  moveBullets(bullets, dt);
  removeBullets(bullets);
};

const drawBullet = (bullet) => {
  const { shape: bulletShape } = bullet;
  const shape = {
    x: bulletShape.x,
    y: bulletShape.y,
    width: bulletShape.width,
    height: bulletShape.height
  };
  r.DrawRectangleRounded(shape, bulletShape.roundness, bulletShape.segments, bullet.color);
};

const draw = (bullets) => {
  bullets.forEach(drawBullet);
};

module.exports = { init, addBullet, update, draw, };
