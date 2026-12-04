const r = require("raylib");

const getNewEnemy = (screen, config) => {
    const x = r.GetRandomValue(0, screen.WIDTH - config.size.x);
    const y = config.defaultY;
    const width = config.size.x;
    const height = config.size.y;
    return { rect: { x, y, width, height }, time: 0 };
};

const moveEnemies = (enemies, config, screen) => {
    for (let i = 0; i < enemies.length; i++) {
        const enemy = enemies[i];
        if (enemy.rect.y > screen.HEIGHT) enemies.splice(i, 1);
        else enemy.rect.y += config.speed;
    }
};

const removeDeadEnemies = (enemies, bullets, gameStates, spaceShipBlast) => {
    for (let i = 0; i < enemies.length; i++) {
        const enemy = enemies[i];
        for (let j = 0; j < bullets.length; j++) {
            const bullet = bullets[j];
            if (r.CheckCollisionRecs(bullet, enemy.rect)) {
                r.PlaySound(spaceShipBlast);
                enemies.splice(i, 1);
                bullets.splice(i, 1);
                gameStates.score += 10;
            }
        }
    }
};

const shootBullets = (enemy, bullets) => {
    const x = enemy.rect.x + enemy.rect.width / 2;
    const y = enemy.rect.y;
    const width = 3;
    const height = 10;
    bullets.push({ x, y, width, height });
    bullets.push({ x, y: y + 60, width, height });
};

const shoot = (enemies, bullets) => {
    for (const enemy of enemies) {
        if (enemy.time % 60 === 0) shootBullets(enemy, bullets);
        enemy.time += 1;
    }
};

const updateEnemies = (
    enemies,
    config,
    screen,
    gameStates,
    bullets,
    spaceShipBlast,
) => {
    if (gameStates.time % config.timeGap === 0) {
        enemies.push(getNewEnemy(screen, config));
    }

    removeDeadEnemies(enemies, bullets, gameStates, spaceShipBlast);

    moveEnemies(enemies, config, screen);
};

const drawEnemies = (enemies, texture) => {
    for (const enemy of enemies) {
        r.DrawTexture(texture, enemy.rect.x, enemy.rect.y, r.WHITE);
    }
};

module.exports = {
    updateEnemies,
    drawEnemies,
    shoot,
};
