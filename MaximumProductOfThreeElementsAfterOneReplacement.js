function maxProduct(nums) {
    nums.sort((a, b) => a - b);

    const n = nums.length;
    const a = nums[0];
    const b = nums[1];
    const c = nums[n - 2];
    const d = nums[n - 1];
    const LIMIT = 100000;

    return Math.max(
        a * b * LIMIT,
        c * d * LIMIT,
        a * d * (-LIMIT)
    );
}

const nums1 = [-5, 7, 0];
console.log(maxProduct(nums1)); // 3500000
