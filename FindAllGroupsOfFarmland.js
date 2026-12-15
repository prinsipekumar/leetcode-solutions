function findFarmland(land) {
    const m = land.length;
    const n = land[0].length;
    const result = [];

    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            if (
                land[r][c] === 1 &&
                (r === 0 || land[r - 1][c] === 0) &&
                (c === 0 || land[r][c - 1] === 0)
            ) {
                let bottom = r;
                let right = c;

                while (bottom + 1 < m && land[bottom + 1][c] === 1) {
                    bottom++;
                }

                while (right + 1 < n && land[r][right + 1] === 1) {
                    right++;
                }

                result.push([r, c, bottom, right]);
            }
        }
    }

    return result;
}

const land = [
    [1, 0, 0],
    [0, 1, 1],
    [0, 1, 1]
];

console.log(findFarmland(land));  // [ [ 0, 0, 0, 0 ], [ 1, 1, 2, 2 ] ]
