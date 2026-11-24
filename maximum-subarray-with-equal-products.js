function maxLength(nums) {
    const gcd = (a, b) => {
        while (b !== 0) {
            [a, b] = [b, a % b];
        }
        return a;
    };

    const lcm = (a, b) => (a / gcd(a, b)) * b;

    let ans = 0;

    for (let i = 0; i < nums.length; i++) {
        let product = 1;
        let currentGcd = 0;
        let currentLcm = 1;

        for (let j = i; j < nums.length; j++) {
            product *= nums[j];
            currentGcd =
                currentGcd === 0
                    ? nums[j]
                    : gcd(currentGcd, nums[j]);

            currentLcm = lcm(currentLcm, nums[j]);

            if (product === currentGcd * currentLcm) {
                ans = Math.max(ans, j - i + 1);
            }
        }
    }

    return ans;
}

console.log(maxLength([1, 2, 1, 2, 1, 1, 1]));  // 5
console.log(maxLength([2, 3, 4, 5, 6]));  // 3
console.log(maxLength([1, 2, 3, 1, 4, 5, 1]));  // 5
