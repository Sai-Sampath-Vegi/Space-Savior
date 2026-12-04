const r = require("raylib");

const { updateGameState } = require("./src/game");
const { checkCollisions } = require("./src/collision");
const inv = require("./src/invader");
const ship = require("./src/spaceship");
const bullet = require("./src/bullet");

const isRunning = () => !r.WindowShouldClose();

const teardown = () => { r.CloseWindow(); };

const initWorld = () => {
  const screen = {
    WIDTH: 800,
    HEIGHT: 1000,
    TITLE: "Space savior",
    FPS: 120,
  };

  const spaceship = ship.init(screen);

  const invaders = inv.init(screen);
  const gapWithinInvaders = 550;

  const bulletsConfig = bullet.init();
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

const update = (world) => {
  const dt = r.GetFrameTime();

  if (!world.gameState.isGameRunning) { return; }

  ship.update(world.spaceship, world.screen, dt);
  inv.update(world.invaders, world.gapWithinInvaders, dt);

  if (r.IsKeyPressed(r.KEY_SPACE)) {
    bullet.addBullet(world.bullets, world.bulletsConfig, world.spaceship);
  }
  bullet.update(world.bullets, dt);

  checkCollisions(world.bullets, world.invaders);

  world.gameState = updateGameState(world);
};

const drawObject = (object) => {
  const { shape, color } = object;
  r.DrawRectangleRec(shape, color);
};

const draw = (world) => {
  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  bullet.draw(world.bullets);
  drawObject(world.spaceship);
  world.invaders.forEach(drawObject);

  r.EndDrawing();
};

module.exports = { setup, draw, update, isRunning, teardown, };
