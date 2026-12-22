var minDeletion = function(s, k) {
    const freq = new Map();

    for (const char of s) {
        freq.set(char, (freq.get(char) || 0) + 1);
    }

    const counts = [...freq.values()].sort((a, b) => a - b);
    const remove = Math.max(0, counts.length - k);
    let deletions = 0;

    for (let i = 0; i < remove; i++) {
        deletions += counts[i];
    }

    return deletions;
};

console.log(minDeletion("abc", 2));  //1
console.log(minDeletion("aabb", 2));  //0
console.log(minDeletion("yyyzz", 1));  //2
console.log(minDeletion("aaabbc", 2));  //1
