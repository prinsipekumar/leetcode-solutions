function countPyramids(grid) {
    const m = grid.length;
    const n = grid[0].length;

    let result = 0;

    const down = Array.from({ length: m }, () => Array(n).fill(0));

    for (let r = m - 1; r >= 0; r--) {
        for (let c = 0; c < n; c++) {
            if (grid[r][c] === 0) continue;

            down[r][c] = 1;

            if (r < m - 1 && c > 0 && c < n - 1) {
                down[r][c] =
                    1 +
                    Math.min(
                        down[r + 1][c - 1],
                        down[r + 1][c],
                        down[r + 1][c + 1]
                    );
            }

            result += down[r][c] - 1;
        }
    }

    const up = Array.from({ length: m }, () => Array(n).fill(0));

    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            if (grid[r][c] === 0) continue;

            up[r][c] = 1;

            if (r > 0 && c > 0 && c < n - 1) {
                up[r][c] =
                    1 +
                    Math.min(
                        up[r - 1][c - 1],
                        up[r - 1][c],
                        up[r - 1][c + 1]
                    );
            }

            result += up[r][c] - 1;
        }
    }

    return result;
}

const grid1 = [
    [0, 1, 1, 0],
    [1, 1, 1, 1]
];

const grid2 = [
    [1, 1, 1],
    [1, 1, 1]
];

console.log(countPyramids(grid1)); // 2
console.log(countPyramids(grid2)); // 2
