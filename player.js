function movePlayerRight(world) {
    const { screen, player } = world;
    player.x =
        player.x + player.WIDTH > screen.WIDTH ? player.x : player.x + 10;
}

function movePlayerLeft(world) {
    const { player } = world;
    player.x = player.x < 0 ? player.x : player.x - 10;
}

module.exports = {
    movePlayerLeft,
    movePlayerRight,
};
