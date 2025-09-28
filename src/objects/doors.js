import k from "../kaplay";

const DOOR_POSITIONS = [
  [766, 244],
  [912, 244],
  [1056, 244],
  [1296, 244],
  [1391, 244],
  [1680, 244],
  [1870, 244],
  [2065, 244],
];

export function addDoors() {
  DOOR_POSITIONS.forEach(([x, y]) => {
    k.add([k.sprite("door"), k.pos(x, y), k.scale(1.5), k.area(), "door"]);
  });
}
