const r = require("raylib");
const e = require("./enemies");

const running = function () {
    return !r.WindowShouldClose();
};

const setup = function () {
    const screen = {
        WIDTH: 500,
        HEIGHT: 500,
        FPS: 60,
        TITLE: "Put your title here",
    };

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(screen.WIDTH, screen.HEIGHT, screen.TITLE);
    r.SetTargetFPS(screen.FPS);

    return {
        screen,
    };
};

const update = function (world) {
    // change the state
};

const draw = function (world) {
    r.BeginDrawing();
    r.ClearBackground(r.WHITE);

    r.DrawRectangle(10, 10, 100, 100, r.RED);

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
