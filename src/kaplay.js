import kaplay from "kaplay";

export default kaplay({
  focus: false,
  font: "happy",
  background: "#000000",

  buttons: {
    up: {
      keyboard: ["up", "w"],
    },
    down: {
      keyboard: ["down", "s"],
    },
    left: {
      keyboard: ["left", "a"],
    },
    right: {
      keyboard: ["right", "d"],
    },
    interact: {
      keyboard: ["space", "enter"],
    },
  },
});
