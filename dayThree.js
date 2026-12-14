const isIntsection = (line1, line2) => {
    const D =
        (line1.x2 - line1.x1) * (line2.y2 - line2.y1) -
        (line2.x2 - line2.x1) * (line1.y2 - line1.y1);
    return D;
};

console.log(
    isIntsection(
        { x1: 8, y1: 0, x2: 8, y2: 5 },
        { x1: 0, y1: 7, x2: 6, y2: 7 },
    ),
);
