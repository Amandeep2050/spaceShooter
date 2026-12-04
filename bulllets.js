const r = require("raylib");

function updateBullets(bullets, direction) {
    for (let i = 0; i < bullets.length; i++) {
        const bullet = bullets[i];
        if (bullet.y < 0) bullets.splice(i, 1);
        else bullet.y += direction * 10;
    }
}

const createBullet = (player, bullets) => {
    const x = player.rect.x + player.rect.width / 2;
    const y = player.rect.y + 10;
    const width = 3;
    const height = 10;

    bullets.push({ x, y, width, height });
};

const drawBullets = (bullets) => {
    for (const bullet of bullets) {
        r.DrawRectangleRec(bullet, r.GOLD);
    }
};

module.exports = {
    createBullet,
    drawBullets,
    updateBullets,
};
