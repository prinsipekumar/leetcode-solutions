function minimumAverageDifference(nums) {
    const n = nums.length;

    let totalSum = 0n;
    for (const num of nums) {
        totalSum += BigInt(num);
    }

    let prefixSum = 0n;
    let minDiff = BigInt(Number.MAX_SAFE_INTEGER);
    let result = 0;

    for (let i = 0; i < n; i++) {
        prefixSum += BigInt(nums[i]);

        const leftAvg = prefixSum / BigInt(i + 1);

        const rightSum = totalSum - prefixSum;
        const rightCount = n - i - 1;
        const rightAvg =
            rightCount === 0 ? 0n : rightSum / BigInt(rightCount);

        const diff =
            leftAvg > rightAvg
                ? leftAvg - rightAvg
                : rightAvg - leftAvg;

        if (diff < minDiff) {
            minDiff = diff;
            result = i;
        }
    }

    return result;
}

const nums = [2, 5, 3, 9, 5, 3];

console.log(minimumAverageDifference(nums)); // 3
