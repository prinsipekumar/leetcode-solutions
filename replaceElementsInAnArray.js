function arrayChange(nums, operations) {
    const pos = new Map();

    for (let i = 0; i < nums.length; i++) {
        pos.set(nums[i], i);
    }

    for (const [oldVal, newVal] of operations) {
        const idx = pos.get(oldVal);

        nums[idx] = newVal;
        pos.delete(oldVal);
        pos.set(newVal, idx);
    }

    return nums;
}

const nums = [1, 2, 4, 6];
const operations = [
    [1, 3],
    [4, 7],
    [6, 1]
];

console.log(arrayChange(nums, operations));  // [3, 2, 7, 1]
