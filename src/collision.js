const isOverlapping = (start1, end1, start2, end2) => {
  return (start1 <= end2) && (start2 <= end1);
};

const checkCollisionRecs = (rec1, rec2) => {
  const rec1HorizontalEnd = rec1.x + rec1.width;
  const rec1VerticalEnd = rec1.y + rec1.height;

  const rec2HorizontalEnd = rec2.x + rec2.width;
  const rec2VerticalEnd = rec2.y + rec2.height;

  return (
    (isOverlapping(rec1.x, rec1HorizontalEnd, rec2.x, rec2HorizontalEnd)) &&
    (isOverlapping(rec1.y, rec1VerticalEnd, rec2.y, rec2VerticalEnd))
  );
};

const checkCollisions = (bullets, invaders) => {
  for (const bullet of bullets) {
    for (const invader of invaders) {
      if (checkCollisionRecs(invader.shape, bullet.shape)) {
        bullet.isCollided = true;
        invader.isCollided = true;
      }
    }
  }
};

module.exports = {
  checkCollisionRecs,
  checkCollisions,
};
