var minimumCost = function(nums, cost, k) {
    const n = nums.length;

    const prefixNums = new Array(n + 1).fill(0);
    const prefixCost = new Array(n + 1).fill(0);

    for (let i = 0; i < n; i++) {
        prefixNums[i + 1] = prefixNums[i] + nums[i];
        prefixCost[i + 1] = prefixCost[i] + cost[i];
    }

    const dp = new Array(n + 1).fill(Infinity);
    dp[n] = 0;

    for (let i = n - 1; i >= 0; i--) {
        for (let j = i; j < n; j++) {
            const subarrayCost =
                prefixNums[j + 1] * (prefixCost[j + 1] - prefixCost[i]) +
                k * (prefixCost[n] - prefixCost[i]) +
                dp[j + 1];

            dp[i] = Math.min(dp[i], subarrayCost);
        }
    }

    return dp[0];
};

console.log(minimumCost([3, 1, 4], [4, 6, 6], 1));  //110
console.log(minimumCost([4, 8, 5, 1, 14, 2, 2, 12, 1], [7, 2, 8, 4, 2, 2, 1, 1, 2], 7));  //985
