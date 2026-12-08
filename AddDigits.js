function addDigits(num) {
    while (num >= 10) {
        let sum = 0;

        while (num > 0) {
            sum += num % 10;
            num = Math.floor(num / 10);
        }

        num = sum;
    }

    return num;
}

const num = 38;

console.log(addDigits(num)); // 2
