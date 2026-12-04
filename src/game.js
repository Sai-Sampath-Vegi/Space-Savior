const r = require("raylib");
const { checkCollisionRecs } = require("./collision");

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

const hasPlayerWonGame = (world) => world.invaders.length === 0;

const updateGameState = (world) => {
  const isGameRunning = !isGameOver(world);
  const hasPlayerWon = hasPlayerWonGame(world);
  return { isGameRunning, hasPlayerWon };
};

const showRestartScreen = (gameState) => {
  const msg = gameState.hasPlayerWon ? "You've saved our base" : "Opps! You've failed to save our base";
  const restartMsg = "Press 'r' to restart";

  r.DrawRectangle(200, 350, 400, 300, { r: 180, g: 130, b: 136, a: 180 });
  r.DrawText(msg, 210, 450, 20, r.RAYWHITE);
  r.DrawText(restartMsg, 320, 500, 15, r.WHITE);
};

module.exports = { updateGameState, showRestartScreen };
