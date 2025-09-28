import k from "../kaplay";

const KNIGHT_POSITIONS = [
  [672, 246],
  [1152, 246],
  [1488, 246],
];

export function addKnights() {
  KNIGHT_POSITIONS.forEach(([x, y]) => {
    k.add([k.sprite("knight"), k.pos(x, y), k.scale(1.5), k.area(), "knight"]);
  });
}
