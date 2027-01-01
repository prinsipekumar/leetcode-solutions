var getPermutation = function(n, k) {
    let numbers = [];
    let factorial = 1;

    for (let i = 1; i <= n; i++) {
        numbers.push(i);
        factorial *= i;
    }

    k--;
    let result = "";

    for (let i = n; i >= 1; i--) {
        factorial /= i;

        let index = Math.floor(k / factorial);

        result += numbers[index];
        numbers.splice(index, 1);

        k %= factorial;
    }

    return result;
};

console.log(getPermutation(3, 3));  //213
