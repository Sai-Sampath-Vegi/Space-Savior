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

  return { screen };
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

const draw = world => {
  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  r.EndDrawing();
};

module.exports = {
  setup,
  draw,
  update,
  isRunning,
  teardown,
};
