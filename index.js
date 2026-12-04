const r = require("raylib");

const isRunning = () => !r.WindowShouldClose();

const teardown = () => { r.CloseWindow(); };

const initWorld = () => {
  const screen = {
    WIDTH: 800,
    HEIGHT: 1000,
    TITLE: "Space savior",
    FPS: 120,
  };

  const spaceshipWidth = 100;
  const spaceship = {
    shape: {
      x: screen.WIDTH / 2 - spaceshipWidth / 2,
      y: screen.HEIGHT * 0.8,
      width: spaceshipWidth,
      height: 100,
    },
    color: r.BROWN,
    velocity: { x: 0, y: 0 },
  };

  return { screen, spaceship };
};

const initScreen = screen => {
  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(screen.WIDTH, screen.HEIGHT, screen.TITLE);
  r.SetTargetFPS(screen.FPS);
};

const setup = () => {
  const world = initWorld();

  initScreen(world.screen);

  return world;
};

const update = world => { };

const drawSpaceship = spaceship => {
  const { shape, color } = spaceship;
  r.DrawRectangleRec(shape, color);
};

const draw = world => {
  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  drawSpaceship(world.spaceship);

  r.EndDrawing();
};

module.exports = {
  setup,
  draw,
  update,
  isRunning,
  teardown,
};
