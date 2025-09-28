import k from "../kaplay";

export function addPlayer() {
  const LIVES = 9;

  const [bg] = k.get("bg");

  const cat = k.add([
    k.sprite("cat"),
    k.pos(k.center()),
    k.anchor("center"),
    k.scale(2.5),
    k.area(),
    k.health(LIVES),
    "cat",
  ]);

  // Hearts
  for (let i = 0; i < 9; i++) {
    const x = 24 + i * 32;
    const y = 24;

    const heart = k.add([
      k.sprite("heart"),
      k.pos(x, y),
      k.scale(0.5),
      k.fixed(),
      "heart",
    ]);
    cat.onHurt(() => {
      if (i >= cat.hp()) {
        heart.use(k.shader("grayscale"));
        // heart.use(k.opacity(0.2));
      }
    });
  }

  cat.onUpdate(() => {
    const x = Math.max(k.width() / 2, Math.min(cat.pos.x, bg.width));
    const y = Math.max(k.height() / 2, Math.min(cat.pos.y, bg.height));
    k.setCamPos(x, y);
  });

  let lastCollisionTime = 0;

  k.onButtonDown(["up", "down", "left", "right"], (button) => {
    const currentTime = Date.now();
    if (currentTime - lastCollisionTime < 1000) {
      return; // Ignore if within debounce time
    }

    let dx = 0;
    let dy = 0;
    const MOVE_BY = 3;

    if (button === "up") dy -= MOVE_BY;
    if (button === "down") dy += MOVE_BY;
    if (button === "left") dx -= MOVE_BY;
    if (button === "right") dx += MOVE_BY;

    cat.moveBy(dx, dy);
  });

  cat.onCollide("knight", (obj, col) => {
    if (Date.now() - lastCollisionTime < 200) {
      return; // Ignore if within debounce time
    }

    cat.hurt(1);

    console.log("collided with knight", obj, col);
    lastCollisionTime = Date.now();
    cat.moveBy(48);
    k.addKaboom(obj.pos);
  });
}
