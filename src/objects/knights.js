import k from "../kaplay";

export function addKnights() {
  const knight = k.add([
    k.sprite("knight"),
    k.pos(120, center().y),
    k.anchor("center"),
    k.scale(1.5),
    k.area(),
    "knight",
  ]);
}
