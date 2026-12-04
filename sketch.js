const r = require("raylib");
const e = require("./enemies");
const p = require("./player");
const b = require("./bulllets");
const s = require("./stars");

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

    screen.center = {
        x: screen.WIDTH / 2,
        y: screen.HEIGHT / 2,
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
    const basicEnemies = [];

    const shootingEnemiesConfig = {
        size: {
            x: 80,
            y: 120,
        },
        defaultY: -120,
        speed: 3,
        color: r.DARKPURPLE,
        timeGap: 500,
    };
    const shootingEnemies = [
        { rect: { x: 200, y: 100, width: 80, height: 120 } },
    ];
    const enemyBullets = [];

    const bullets = [];

    const gameStates = {
        time: 0,
        isGameOver: false,
    };

    const starProp = {
        numberOfStars: 2000,
        maxRadius: 6,
    };

    const stars = s.generateStars(starProp, screen);

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(screen.WIDTH, screen.HEIGHT, screen.TITLE);
    r.SetTargetFPS(screen.FPS);

    return {
        screen,
        player,
        gameStates,
        bullets,
        basicEnemies,
        basicEnemiesConfig,
        shootingEnemies,
        shootingEnemiesConfig,
        enemyBullets,
        starProp,
        stars,
    };
};

const collisionWith = (player, obstacles) => {
    for (let i = 0; i < obstacles.length; i++) {
        const obs = obstacles[i];
        const obsRec = obs.rect === undefined ? obs : obs.rect;
        if (r.CheckCollisionRecs(player.rect, obsRec)) {
            player.lifes -= 1;
            obstacles.splice(i, 1);
        }
    }
};

const updatePlayerLife = (
    player,
    basicEnemies,
    shootingEnemies,
    enemyBullets,
) => {
    collisionWith(player, basicEnemies);
    collisionWith(player, shootingEnemies);
    collisionWith(player, enemyBullets);
};

const updateGameStates = (player, gameStates) => {
    gameStates.time += 1;

    if (player.lifes < 1) gameStates.isGameOver = true;
};

const update = function (world) {
    if (world.gameStates.isGameOver) return;

    s.updateStars(world);
    e.updateBasicEnemies(
        world.basicEnemies,
        world.basicEnemiesConfig,
        world.screen,
        world.gameStates.time,
        world.bullets,
    );

    e.updateBasicEnemies(
        world.shootingEnemies,
        world.shootingEnemiesConfig,
        world.screen,
        world.gameStates.time,
        world.bullets,
    );
    e.shoot(world.shootingEnemies, world.enemyBullets);

    p.updatePlayer(world);
    b.updateBullets(world.bullets, -1);
    b.updateBullets(world.enemyBullets, 1);

    updatePlayerLife(
        world.player,
        world.basicEnemies,
        world.shootingEnemies,
        world.enemyBullets,
    );
    updateGameStates(world.player, world.gameStates);
};

const draw = function (world) {
    const { player } = world;

    r.BeginDrawing();
    r.ClearBackground(r.BLACK);

    s.drawStars(world.stars);
    e.drawEnemies(world.basicEnemies, world.basicEnemiesConfig);
    b.drawBullets(world.enemyBullets);
    e.drawEnemies(world.shootingEnemies, world.shootingEnemiesConfig);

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
