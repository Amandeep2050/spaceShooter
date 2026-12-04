const r = require("raylib");
const e = require("./enemies");
const p = require("./player");
const b = require("./bulllets");

const running = function () {
    return !r.WindowShouldClose();
};

const setup = function () {
    const screen = {
        WIDTH: 1500,
        HEIGHT: 900,
        FPS: 60,
        TITLE: "Space Shooter",
    };

    const shipSize = 60;

    const player = {
        rect: {
            x: 10,
            y: screen.HEIGHT - shipSize,
            width: shipSize,
            height: shipSize,
        },
        lifes: 3,
        speed: 10,
    };

    const basicEnemiesConfig = {
        size: {
            x: 50,
            y: 100,
        },
        defaultY: -100,
        speed: 5,
        color: r.DARKBLUE,
        timeGap: 120,
    };

    const bullets = [{ x: 200, y: 500, width: 3, height: 10 }];

    const basicEnemies = [];

    const gameStates = {
        time: 0,
        isGameOver: false,
    };

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(screen.WIDTH, screen.HEIGHT, screen.TITLE);
    r.SetTargetFPS(screen.FPS);

    return {
        screen,
        player,
        gameStates,
        bullets,
        enemies: basicEnemies,
        enemiesConfig: basicEnemiesConfig,
    };
};

const updatePlayerLife = (player, enemies, enemyConfig) => {
    const width = enemyConfig.size.x;
    const height = enemyConfig.size.y;

    for (let i = 0; i < enemies.length; i++) {
        const enemy = enemies[i];
        const enemyRec = { x: enemy.x, y: enemy.y, width, height };
        if (r.CheckCollisionRecs(player.rect, enemyRec)) {
            player.lifes -= 1;
            enemies.splice(i, 1);
        }
    }
};

const updateGameStates = (player, gameStates) => {
    gameStates.time += 1;

    if (player.lifes < 1) gameStates.isGameOver = true;
};

const update = function (world) {
    if (world.gameStates.isGameOver) return;

    e.updateBasicEnemies(
        world.enemies,
        world.enemiesConfig,
        world.screen,
        world.gameStates.time,
    );

    p.updatePlayer(world);
    b.updateBullets(world.bullets);

    updatePlayerLife(
        world.player,
        world.enemies,
        world.enemiesConfig,
        world.gameStates,
    );
    updateGameStates(world.player, world.gameStates);
};

const draw = function (world) {
    const { player } = world;

    r.BeginDrawing();
    r.ClearBackground(r.BLACK);

    e.drawEnemies(world.enemies, world.enemiesConfig);

    b.drawBullets(world.bullets);
    r.DrawRectangleRec(player.rect, r.BLUE);

    r.EndDrawing();
};

const teardown = function () {
    r.CloseWindow();
};

module.exports = {
    running,
    setup,
    update,
    draw,
    teardown,
};
