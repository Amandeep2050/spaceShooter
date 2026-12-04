const r = require("raylib");
const b = require("./bulllets");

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
    const { player, bullets } = world;

    if (r.IsKeyDown(r.KEY_RIGHT)) {
        movePlayerRight(world);
    }
    if (r.IsKeyDown(r.KEY_LEFT)) {
        movePlayerLeft(world);
    }
    if (r.IsKeyPressed(r.KEY_SPACE)) {
        r.PlaySound(world.fireSound);
        b.createBullet(player, bullets);
    }
};

const drawPlayerLife = (player) => {
    let x = 20;
    let y = 20;
    for (let i = 0; i < player.lifes; i++) {
        r.DrawCircle(x, y, 10, r.RED);
        x += 30;
    }
};

module.exports = {
    updatePlayer,
    drawPlayerLife,
};
