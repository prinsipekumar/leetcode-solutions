var subArrayRanges = function(nums) {
    const n = nums.length;

    const calculate = (isMax) => {
        let stack = [];
        let sum = 0;

        for (let i = 0; i <= n; i++) {
            while (
                stack.length &&
                (
                    i === n ||
                    (isMax
                        ? nums[stack[stack.length - 1]] < nums[i]
                        : nums[stack[stack.length - 1]] > nums[i])
                )
            ) {
                const mid = stack.pop();
                const left = stack.length ? stack[stack.length - 1] : -1;

                sum += nums[mid] * (mid - left) * (i - mid);
            }

            if (i < n) stack.push(i);
        }

        return sum;
    };

    return calculate(true) - calculate(false);
};

console.log(subArrayRanges([1, 2, 3]));  //4
console.log(subArrayRanges([1, 3, 3]));  //4
console.log(subArrayRanges([4, -2, -3, 4, 1]));  //59
