function canMakeSubsequence(s, t) {
    const m = s.length;
    let i0 = 0;
    let i1 = 0;

    for (let j = 0; j < t.length && i1 < m; j++) {
        if (s[i1] === t[j]) {
            i1++;
        }

        i1 = Math.max(i1, i0 + 1);

        if (i0 < m && s[i0] === t[j]) {
            i0++;
        }
    }

    return i1 === m;
}

console.log(canMakeSubsequence("cat", "chat")); // true
