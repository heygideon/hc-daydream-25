import k from "../kaplay.js";

k.scene("win", () => {
  k.add([k.text("You Win!"), k.pos(k.center()), k.anchor("center"), k.fixed()]);
});
