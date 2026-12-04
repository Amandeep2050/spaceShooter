const { UpdateMusicStream } = require("raylib");
const sketch = require("./sketch");

const loop = function (world) {
    while (sketch.running()) {
        UpdateMusicStream(world.BackGroundBGM);
        sketch.update(world);
        sketch.draw(world);
    }
};

const main = function () {
    const world = sketch.setup();
    loop(world);
    sketch.teardown(world);
};

main();
