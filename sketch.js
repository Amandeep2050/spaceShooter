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

    const shipHeight = 70;

    const player = {
        rect: {
            x: 10,
            y: screen.HEIGHT - 100,
            width: 100,
            height: shipHeight,
        },
        lifes: 3,
        speed: 10,
    };

    const basicEnemiesConfig = {
        size: {
            x: 100,
            y: 60,
        },
        defaultY: -100,
        speed: 5,
        color: r.DARKBLUE,
        timeGap: 60,
    };
    const basicEnemies = [];

    const shootingEnemiesConfig = {
        size: {
            x: 120,
            y: 80,
        },
        defaultY: -120,
        speed: 3,
        color: r.DARKPURPLE,
        timeGap: 200,
    };
    const shootingEnemies = [];
    const enemyBullets = [];

    const shields = [];

    const bullets = [];

    const gameStates = {
        time: 0,
        score: 0,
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

    const img = r.LoadImage("./assets/spaceShip.png");
    r.ImageResize(img, 100, 70);
    const playerTexture = r.LoadTextureFromImage(img);

    const img1 = r.LoadImage("./assets/subMainSpaceShip.png");
    r.ImageResize(img1, 100, 60);
    const enemyTexture1 = r.LoadTextureFromImage(img1);

    const img2 = r.LoadImage("./assets/mainSpaceShip.png");
    r.ImageResize(img2, 120, 80);
    const enemyTexture2 = r.LoadTextureFromImage(img2);

    r.InitAudioDevice();
    const fireSound = r.LoadSound("./assets/laser_fire.wav");
    const BackGroundBGM = r.LoadMusicStream("./assets/backGroundBGM.wav");
    const spaceShipBlast = r.LoadSound("./assets/spaceShip_blast.wav");
    BackGroundBGM.looping = true;
    r.PlayMusicStream(BackGroundBGM);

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
        playerTexture,
        enemyTexture1,
        enemyTexture2,
        fireSound,
        spaceShipBlast,
        BackGroundBGM,
    };
};

const collisionWith = (player, obstacles, spaceShipBlast) => {
    for (let i = 0; i < obstacles.length; i++) {
        const obs = obstacles[i];
        const obsRec = obs.rect === undefined ? obs : obs.rect;
        if (r.CheckCollisionRecs(player.rect, obsRec)) {
            r.PlaySound(spaceShipBlast);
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
    spaceShipBlast,
) => {
    collisionWith(player, basicEnemies, spaceShipBlast);
    collisionWith(player, shootingEnemies, spaceShipBlast);
    collisionWith(player, enemyBullets, spaceShipBlast);
};

const updateGameStates = (player, gameStates) => {
    gameStates.time += 1;

    if (player.lifes < 1) gameStates.isGameOver = true;
};

const update = function (world) {
    if (world.gameStates.isGameOver) {
        r.DrawText("GAME OVER", 400, 400, 100, r.WHITE);
        return;
    }

    s.updateStars(world);
    e.updateEnemies(
        world.basicEnemies,
        world.basicEnemiesConfig,
        world.screen,
        world.gameStates,
        world.bullets,
        world.spaceShipBlast,
    );

    e.updateEnemies(
        world.shootingEnemies,
        world.shootingEnemiesConfig,
        world.screen,
        world.gameStates,
        world.bullets,
        world.spaceShipBlast,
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
    const { player, playerTexture, enemyTexture1, enemyTexture2 } = world;

    r.BeginDrawing();
    r.ClearBackground(r.BLACK);

    s.drawStars(world.stars);
    e.drawEnemies(world.basicEnemies, enemyTexture1);
    b.drawBullets(world.enemyBullets);
    e.drawEnemies(world.shootingEnemies, enemyTexture2);

    b.drawBullets(world.bullets);
    r.DrawTexture(playerTexture, player.rect.x, player.rect.y, r.WHITE);
    r.DrawText(`score:${world.gameStates.score}`, 10, 20, 50, r.WHITE);

    p.drawPlayerLife(player);

    r.EndDrawing();
};

const teardown = function (world) {
    r.StopMusicStream(world.BackGroundBGM);
    r.StopSound(world.fireSound);
    r.StopSound(world.spaceShipBlast);
    r.UnloadSound(world.fireSound);
    r.UnloadSound(world.spaceShipBlast);
    r.UnloadMusicStream(world.BackGroundBGM);
    r.CloseAudioDevice();
    r.CloseWindow();
};

module.exports = {
    running,
    setup,
    update,
    draw,
    teardown,
};
