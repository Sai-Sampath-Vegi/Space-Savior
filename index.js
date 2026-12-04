const r = require("raylib");

const { updateGameState } = require("./src/game");
const { checkCollisions } = require("./src/collision");
const inv = require("./src/invader");
const ship = require("./src/spaceship");
const bullet = require("./src/bullet");

const isRunning = () => !r.WindowShouldClose();

const teardown = (world) => {
  r.UnloadTexture(world.textures.background);
  r.UnloadTexture(world.textures.spaceship);
  r.UnloadTexture(world.textures.invader);
  r.CloseWindow();
};

const initWorld = () => {
  const screen = {
    WIDTH: 800,
    HEIGHT: 1000,
    TITLE: "Space savior",
    FPS: 120,
  };

  const spaceship = ship.init(screen);

  const invaders = inv.init(screen);
  const gapWithinInvaders = 450;

  const bulletsConfig = bullet.init();
  const bullets = [];

  const textures = {};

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
    textures,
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

  world.textures.background = r.LoadTexture("assets/backgroud.png");
  world.textures.spaceship = r.LoadTexture("assets/spaceship.png");
  world.textures.invader = r.LoadTexture("assets/invader.png");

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

const draw = (world) => {
  r.BeginDrawing();
  r.ClearBackground(r.BLACK);
  r.DrawTexture(world.textures.background, 0, 0, r.WHITE);

  r.DrawRectangle(0, 0, world.screen.WIDTH, world.screen.HEIGHT, { r: 0, g: 0, b: 0, a: 180 });

  bullet.draw(world.bullets);
  ship.draw(world.spaceship, world.textures.spaceship);
  inv.draw(world.invaders, world.textures.invader);

  r.EndDrawing();
};

module.exports = { setup, draw, update, isRunning, teardown, };
