const index = require("./index");

const loop = world => {
  while (index.isRunning()) {
    index.update(world);
    index.draw(world);
  }
};

const main = () => {
  const world = index.setup();
  loop(world);
  index.teardown(world);
};

main();
