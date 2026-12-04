const r = require("raylib");

const { createInvaders, updateInvaders } = require("./src/invader");
const { addBullet, drawBullets, updateBullets } = require("./src/bullet");
const { checkCollisions, checkCollisionRecs } = require("./src/collision");

const isRunning = () => !r.WindowShouldClose();

const teardown = () => { r.CloseWindow(); };

const initSpaceship = (screen) => {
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

const initInvaders = (screen) => {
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
    initialVelocity: { x: 0, y: 240 }
  };

  const invaderCount = 20;

  const invaders = createInvaders(invaderRange, invaderConfig, invaderCount);

  return invaders;
};

const initBullets = () => ({
  shape: {
    width: 5,
    height: 20,
    roundness: 50,
    segments: 8,
  },
  color: r.WHITE,
  velocity: { x: 0, y: 360 },
});

const initWorld = () => {
  const screen = {
    WIDTH: 800,
    HEIGHT: 1000,
    TITLE: "Space savior",
    FPS: 120,
  };

  const spaceship = initSpaceship(screen);

  const invaders = initInvaders(screen);
  const gapWithinInvaders = 550;

  const bulletsConfig = initBullets();
  const bullets = [];

  const gameState = {
    isGameRunning: true,
    hasPlayerWon: false,
  };

  return {
    screen,
    spaceship,
    invaders,
    gapWithinInvaders,
    bulletsConfig,
    bullets,
    gameState,
  };
};

const initScreen = (screen) => {
  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(screen.WIDTH, screen.HEIGHT, screen.TITLE);
  r.SetTargetFPS(screen.FPS);
};

const setup = () => {
  const world = initWorld();
  initScreen(world.screen);

  return world;
};

const isGameOver = (world) => {
  const { invaders, spaceship } = world;

  const hasAnyInvaderPastScreen = invaders.some(invader => {
    return (invader.shape.y + invader.shape.height) > r.GetScreenHeight();
  });

  const hasAnyInvaderHitSpaceship = invaders.some(invader => {
    return checkCollisionRecs(spaceship.shape, invader.shape);
  });

  return hasAnyInvaderPastScreen || hasAnyInvaderHitSpaceship;
};

const hasPlayerWon = (world) => world.invaders.length === 0;

const updateSpaceship = (spaceship, screen, dt) => {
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

const update = (world) => {
  const dt = r.GetFrameTime();

  if (!world.gameState.isGameRunning) { return; }

  updateSpaceship(world.spaceship, world.screen, dt);
  updateInvaders(world.invaders, world.gapWithinInvaders, dt);

  if (r.IsKeyPressed(r.KEY_SPACE)) {
    addBullet(world.bullets, world.bulletsConfig, world.spaceship);
  }
  updateBullets(world.bullets, dt);

  checkCollisions(world.bullets, world.invaders);

  world.gameState.isGameRunning = !isGameOver(world);
  world.gameState.hasPlayerWon = hasPlayerWon(world);
};

const drawObject = (object) => {
  const { shape, color } = object;
  r.DrawRectangleRec(shape, color);
};

const draw = (world) => {
  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  drawBullets(world.bullets);
  drawObject(world.spaceship);
  world.invaders.forEach(drawObject);

  r.EndDrawing();
};

module.exports = {
  setup,
  draw,
  update,
  isRunning,
  teardown,
};
