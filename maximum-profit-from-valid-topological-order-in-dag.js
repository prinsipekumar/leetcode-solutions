var maxProfit = function(n, edges, score) {
    const prerequisites = new Array(n).fill(0);

    for (const [u, v] of edges) {
        prerequisites[v] |= (1 << u);
    }

    const totalMasks = 1 << n;
    const dp = new Float64Array(totalMasks);
    dp.fill(-1);
    dp[0] = 0;

    const bitCount = new Uint8Array(totalMasks);

    for (let mask = 1; mask < totalMasks; mask++) {
        bitCount[mask] = bitCount[mask >> 1] + (mask & 1);
    }

    for (let mask = 0; mask < totalMasks; mask++) {
        if (dp[mask] === -1) continue;

        const position = bitCount[mask] + 1;

        for (let i = 0; i < n; i++) {
            const bit = 1 << i;

            if (mask & bit) continue;

            if ((mask & prerequisites[i]) !== prerequisites[i]) {
                continue;
            }

            const newMask = mask | bit;
            const profit = dp[mask] + score[i] * position;

            dp[newMask] = Math.max(dp[newMask], profit);
        }
    }

    return dp[totalMasks - 1];
};

console.log(maxProfit(3, [[0, 1], [0, 2]], [1, 6, 3]));  //25
