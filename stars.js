const r = require("raylib");
const { randomBetween, calcAngle, isOutOfBound } = require("./geometry");

function getNewPosition(screen) {
    const startPos = {
        x: randomBetween(0, screen.WIDTH),
        y: randomBetween(0, screen.HEIGHT),
    };
    const prevPos = { x: startPos.x, y: startPos.y };

    const angle = calcAngle(startPos, screen.center);

    const radius = 0;

    return {
        startPos,
        prevPos,
        angle,
        radius,
    };
}

function generateStars(starProp, screen) {
    const stars = [];

    for (let i = 0; i <= starProp.numberOfStars; i++) {
        const star = getNewPosition(screen);
        stars.push(star);
    }

    return stars;
}

function updateStar(stars, screen) {
    const vf = stars.radius * 20;

    const velocity = stars.startPos.x < screen.WIDTH / 2 ? -vf : vf;

    stars.prevPos.x = stars.startPos.x;
    stars.prevPos.y = stars.startPos.y;

    stars.startPos.y += velocity * Math.sin(stars.angle);
    stars.startPos.x += velocity * Math.cos(stars.angle);

    stars.radius = stars.radius < 3 ? stars.radius + 0.0009 : stars.radius;
}

function updateStars(world) {
    const stars = world.stars;
    const screen = world.screen;

    for (let i = 0; i < stars.length; i++) {
        updateStar(stars[i], screen);

        if (
            isOutOfBound(-10, screen.WIDTH + 100, stars[i].startPos.x) ||
            isOutOfBound(-10, screen.HEIGHT + 100, stars[i].startPos.y)
        ) {
            stars[i] = getNewPosition(screen, world.starProp.maxRadius);
        }
    }
}

function drawStars(stars) {
    for (const star of stars) {
        r.DrawCircleV(star.startPos, star.radius, r.WHITE);
        r.DrawLineEx(star.startPos, star.prevPos, 2, r.WHITE);
    }
}

module.exports = {
    generateStars,
    updateStars,
    drawStars,
};
