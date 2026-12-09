function matchReplacement(s, sub, mappings) {
    const allowed = new Set();

    for (const [a, b] of mappings) {
        allowed.add(a + "#" + b);
    }

    const n = s.length;
    const m = sub.length;

    for (let i = 0; i <= n - m; i++) {
        let match = true;

        for (let j = 0; j < m; j++) {
            if (
                sub[j] !== s[i + j] &&
                !allowed.has(sub[j] + "#" + s[i + j])
            ) {
                match = false;
                break;
            }
        }

        if (match) return true;
    }

    return false;
}

const s = "fool3e7bar";
const sub = "leet";
const mappings = [
    ["e", "3"],
    ["t", "7"],
    ["t", "8"]
];

console.log(matchReplacement(s, sub, mappings)); // true
