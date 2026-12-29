var moveZeroes = function (nums) {
  let index = 0;

  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== 0) {
      [nums[index], nums[i]] = [nums[i], nums[index]];
      index++;
    }
  }
};

let nums1 = [0, 1, 0, 3, 12];
let nums2 = [0];
let nums3 = [1, 0, 2, 0, 3];

moveZeroes(nums1);
moveZeroes(nums2);
moveZeroes(nums3);

console.log(nums1); // [1, 3, 12, 0, 0]
console.log(nums2); // [0]
console.log(nums3); // [(1, 2, 3, 0, 0)]
