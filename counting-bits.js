var countBits = function (n) {
  const ans = new Array(n + 1).fill(0);

  for (let i = 1; i <= n; i++) {
    ans[i] = ans[i >> 1] + (i & 1);
  }

  return ans;
};

console.log(countBits(2)); // [0, 1, 1]
console.log(countBits(5)); // [(0, 1, 1, 2, 1, 2)]
