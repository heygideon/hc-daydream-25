import k from "../kaplay.js";

import { addHearts } from "../objects/hearts.js";
import { addPlayer } from "../objects/player.js";
import { addKnights } from "../objects/knights.js";
import { addDoors } from "../objects/doors.js";
import { addWalls } from "../objects/walls.js";

loadSound(
  "sound",
  "public/sounds/3c07d977a92d64d142a60e047d02b5d5e42e0157_8-bit-dungeon-251388_audio.mp4"
);

k.scene("game", () => {
  k.add([
    k.sprite("long-room"),
    k.pos(0, 0),
    k.scale(1.5),
    k.anchor("topleft"),
    "bg",
  ]);

  addHearts();
  addKnights();
  addDoors();
  addWalls();
  addPlayer();
});
