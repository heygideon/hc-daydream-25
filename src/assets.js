import kaplay from "./kaplay";

kaplay.loadSprite("heart", "sprites/icons8-heart-64.png");
kaplay.loadSprite("cat", "sprites/pxl-cat.png");
kaplay.loadSprite("knight", "sprites/pxl-knight.png");
kaplay.loadSprite("chest", "sprites/pxl-chest.png");
kaplay.loadSprite("long-room", "sprites/long-room.png");
kaplay.loadSprite("door", "sprites/door.png");
kaplay.loadSprite("gem1", "sprites/gem1.png");
kaplay.loadSprite("gem2", "sprites/gem2.png");
kaplay.loadSprite("gem3", "sprites/gem3.png");

kaplay.loadShader(
  "grayscale",
  null,
  `vec4 frag(vec2 pos, vec2 uv, vec4 color, sampler2D tex) {
  vec4 tcolor = texture2D(tex, uv);
  float gray = dot(tcolor.rgb, vec3(0.299, 0.587, 0.114));
  return vec4(color.rgb * gray, tcolor.a);
}`
);
