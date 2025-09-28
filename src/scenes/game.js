import k from "../kaplay.js";

import { addHearts } from "../objects/hearts.js";
import { addPlayer } from "../objects/player.js";
import { addKnights } from "../objects/knights.js";

k.scene("game", () => {
  k.add([
    k.sprite("long-room"),
    k.pos(0, 0),
    k.scale(1.5),
    k.anchor("topleft"),
    "bg",
  ]);

  addPlayer();
  addHearts();
  addKnights();
});
