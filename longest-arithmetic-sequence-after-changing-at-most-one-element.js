function longestArithmetic(nums) {
    const n = nums.length;
    const left = Array(n).fill(2);
    const right = Array(n).fill(2);

    left[0] = 1;
    right[n - 1] = 1;

    for (let i = 2; i < n; i++) {
        if (nums[i] - nums[i - 1] === nums[i - 1] - nums[i - 2]) {
            left[i] = left[i - 1] + 1;
        }
    }

    for (let i = n - 3; i >= 0; i--) {
        if (nums[i + 1] - nums[i] === nums[i + 2] - nums[i + 1]) {
            right[i] = right[i + 1] + 1;
        }
    }

    let ans = Math.max(right[1] + 1, left[n - 2] + 1);

    for (let i = 1; i < n - 1; i++) {
        ans = Math.max(ans, left[i - 1] + 1, right[i + 1] + 1);

        const gap = nums[i + 1] - nums[i - 1];

        if (gap % 2 !== 0) continue;

        const d = gap / 2;
        let length = 3;

        if (i >= 2 && nums[i - 1] - nums[i - 2] === d) {
            length += left[i - 1] - 1;
        }

        if (i + 2 < n && nums[i + 2] - nums[i + 1] === d) {
            length += right[i + 1] - 1;
        }

        ans = Math.max(ans, length);
    }

    return ans;
}

console.log(longestArithmetic([9, 7, 5, 10, 1]));  //5
console.log(longestArithmetic([1, 2, 6, 7]));  //3
