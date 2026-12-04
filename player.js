const r = require("raylib");

function movePlayerRight(world) {
    const { screen, player } = world;
    const { rect } = player;
    rect.x =
        rect.x + rect.width > screen.WIDTH ? rect.x : rect.x + player.speed;
}

function movePlayerLeft(world) {
    const { player } = world;
    const { rect } = player;
    rect.x = rect.x < 0 ? rect.x : rect.x - player.speed;
}

const updatePlayer = (world) => {
    if (r.IsKeyDown(r.KEY_RIGHT)) {
        movePlayerRight(world);
    }
    if (r.IsKeyDown(r.KEY_LEFT)) {
        movePlayerLeft(world);
    }
};

module.exports = {
    updatePlayer,
};
