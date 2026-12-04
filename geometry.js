function randomBetween(lower, upper) {
    return Math.floor(lower + Math.random() * (upper - lower));
}

function calcAngle(point1, point2) {
    const slope = (point2.y - point1.y) / (point2.x - point1.x);

    return Math.atan(slope);
}

function isOutOfBound(start, end, point) {
    return point < start || point > end;
}

module.exports = {
    randomBetween,
    calcAngle,
    isOutOfBound,
};
