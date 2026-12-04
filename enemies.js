const r = require("raylib");

const getNewEnemy = (screen, config) => {
    const x = r.GetRandomValue(0, screen.WIDTH - config.size.x);
    const y = config.defaultY;
    return { x, y };
};

const moveEnemies = (enemies, config, screen) => {
    for (let i = 0; i < enemies.length; i++) {
        const enemy = enemies[i];
        if (enemy.y > screen.HEIGHT) enemies.splice(i, 1);
        else enemy.y += config.speed;
    }
};

const updateBasicEnemies = (enemies, config, screen, gameTime) => {
    if (gameTime % config.timeGap === 0) {
        enemies.push(getNewEnemy(screen, config));
    }
    moveEnemies(enemies, config, screen);
};

const drawEnemies = (enemies, config) => {
    for (const enemy of enemies) {
        r.DrawRectangleV(enemy, config.size, r.DARKBLUE);
    }
};

module.exports = {
    updateBasicEnemies,
    drawEnemies,
};
