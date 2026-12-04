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

module.exports = { updateGameState, };
