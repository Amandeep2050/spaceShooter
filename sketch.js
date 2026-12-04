const r = require("raylib");
const e = require("./enemies");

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

    const basicEnemies = [];

    const gameStates = {
        time: 0,
    };

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(screen.WIDTH, screen.HEIGHT, screen.TITLE);
    r.SetTargetFPS(screen.FPS);

    return {
        screen,
        gameStates,
        enemies: basicEnemies,
        enemiesConfig: basicEnemiesConfig,
    };
};

const update = function (world) {
    world.gameStates.time += 1;

    e.updateBasicEnemies(
        world.enemies,
        world.enemiesConfig,
        world.screen,
        world.gameStates.time,
    );
};

const draw = function (world) {
    r.BeginDrawing();
    r.ClearBackground(r.BLACK);

    e.drawEnemies(world.enemies, world.enemiesConfig);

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
