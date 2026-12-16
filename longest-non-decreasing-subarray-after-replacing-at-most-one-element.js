function longestSubarray(nums) {
    const n = nums.length;

    if (n <= 2) return n;

    const left = new Array(n).fill(1);
    const right = new Array(n).fill(1);

    // Longest non-decreasing subarray ending at i
    for (let i = 1; i < n; i++) {
        if (nums[i] >= nums[i - 1]) {
            left[i] = left[i - 1] + 1;
        }
    }

    // Longest non-decreasing subarray starting at i
    for (let i = n - 2; i >= 0; i--) {
        if (nums[i] <= nums[i + 1]) {
            right[i] = right[i + 1] + 1;
        }
    }

    let ans = Math.max(...left);

    for (let i = 0; i < n; i++) {
        let curr = 1;

        if (i > 0) {
            curr = Math.max(curr, left[i - 1] + 1);
        }

        if (i < n - 1) {
            curr = Math.max(curr, right[i + 1] + 1);
        }

        if (
            i > 0 &&
            i < n - 1 &&
            nums[i - 1] <= nums[i + 1]
        ) {
            curr = left[i - 1] + 1 + right[i + 1];
        }

        ans = Math.max(ans, curr);
    }

    return Math.min(ans, n);
}

console.log(longestSubarray([1, 2, 5, 3, 4]));  //5
console.log(longestSubarray([5, 4, 3, 2, 1]));  //2
console.log(longestSubarray([1, 2, 3, 4, 5]));  //5
