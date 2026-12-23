var appealSum = function(s) {
    const last = new Array(26).fill(-1);
    let current = 0;
    let total = 0;

    for (let i = 0; i < s.length; i++) {
        const char = s.charCodeAt(i) - 97;

        current += i - last[char];
        total += current;

        last[char] = i;
    }

    return total;
};

console.log(appealSum("abbca"));  // 28
console.log(appealSum("code"));   // 20
