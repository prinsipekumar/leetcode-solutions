var isPowerOfFour = function (n) {
  return n > 0 && (n & (n - 1)) === 0 && (n - 1) % 3 === 0;
};

console.log(isPowerOfFour(16)); //true
console.log(isPowerOfFour(5)); //false
