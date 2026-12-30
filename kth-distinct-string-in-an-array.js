var kthDistinct = function(arr, k) {
    const freq = new Map();

    for (const str of arr) {
        freq.set(str, (freq.get(str) || 0) + 1);
    }

    for (const str of arr) {
        if (freq.get(str) === 1) {
            k--;

            if (k === 0) {
                return str;
            }
        }
    }

    return "";
};

console.log(kthDistinct(["d", "b", "c", "b", "c", "a"], 2));  //a
console.log(kthDistinct(["aaa", "aa", "a"], 1));  //aaa
