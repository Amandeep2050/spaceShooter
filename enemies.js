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

const removeDeadEnemies = (enemies, config, bullets) => {
    const width = config.size.x;
    const height = config.size.y;

    for (let i = 0; i < enemies.length; i++) {
        const enemy = enemies[i];
        const enemyRec = { x: enemy.x, y: enemy.y, width, height };
        for (let j = 0; j < bullets.length; j++) {
            const bullet = bullets[j];
            if (r.CheckCollisionRecs(bullet, enemyRec)) {
                enemies.splice(i, 1);
                bullets.splice(i, 1);
            }
        }
    }
};

const updateBasicEnemies = (enemies, config, screen, gameTime, bullets) => {
    if (gameTime % config.timeGap === 0) {
        enemies.push(getNewEnemy(screen, config));
    }

    removeDeadEnemies(enemies, config, bullets);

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
