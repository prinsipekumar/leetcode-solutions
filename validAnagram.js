function isAnagram(s, t) {
    if (s.length !== t.length) return false;

    const freq = new Array(26).fill(0);

    for (let i = 0; i < s.length; i++) {
        freq[s.charCodeAt(i) - 97]++;
        freq[t.charCodeAt(i) - 97]--;
    }

    for (const count of freq) {
        if (count !== 0) return false;
    }

    return true;
}

console.log(isAnagram("anagram", "nagaram")); // true
