import k from "../kaplay.js";

loadSound("game-over", "public/sounds/game-over.mp3");

k.scene("lose", () => {
  k.add([
    k.text("Game Over"),
    k.pos(k.center()),
    k.anchor("center"),
    k.fixed(),
  ]);
  k.play("game-over");
});
