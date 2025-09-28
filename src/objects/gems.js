import k from "../kaplay";

let gems = 0;

export function addGems() {
  k.destroyAll("gem");

  gems += 1;

  if (gems >= 1) {
    add([
      k.sprite("gem1"),
      pos(k.width() - 50, 20),
      k.scale(2),
      k.fixed(),
      "gem",
    ]);
  }
  if (gems >= 2) {
    add([
      k.sprite("gem2"),
      pos(k.width() - 90, 20),
      k.scale(2),
      k.fixed(),
      "gem",
    ]);
  }
  if (gems >= 3) {
    add([
      k.sprite("gem3"),
      pos(k.width() - 130, 20),
      k.scale(2),
      k.fixed(),
      "gem",
    ]);

    k.add([
      k.sprite("chest"),
      k.scale(1.5),
      k.pos(191, 145),
      k.area(),
      "chest",
    ]);
  }
}
