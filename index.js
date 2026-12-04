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
      y: screen.HEIGHT * 0.85,
      width: spaceshipWidth,
      height: 100,
    },
    color: r.BROWN,
    velocity: { x: 360, y: 0 },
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

const update = world => {
  const dt = r.GetFrameTime();
  updateSpaceship(world.spaceship, world.screen, dt);
};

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
