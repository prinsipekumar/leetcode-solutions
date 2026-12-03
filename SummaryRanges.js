function summaryRanges(nums) {
    const result = [];
    let start = nums[0];

    for (let i = 0; i < nums.length; i++) {
        if (i === nums.length - 1 || nums[i] + 1 !== nums[i + 1]) {
            result.push(
                start === nums[i]
                    ? String(start)
                    : `${start}->${nums[i]}`
            );

            if (i + 1 < nums.length) {
                start = nums[i + 1];
            }
        }
    }

    return result;
}

console.log(summaryRanges([0, 1, 2, 4, 5, 7])); // [ '0->2', '4->5', '7' ]
