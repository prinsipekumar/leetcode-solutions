var possiblyEquals = function(s1, s2) {
    const n = s1.length;
    const m = s2.length;
    const memo = new Set();

    const isDigit = ch => ch >= '0' && ch <= '9';

    function dfs(i, j, diff) {
        if (i === n && j === m) return diff === 0;

        const key = `${i},${j},${diff}`;

        if (memo.has(key)) return false;
        memo.add(key);

        if (i < n && isDigit(s1[i])) {
            let num = 0;

            for (let k = i; k < Math.min(i + 3, n); k++) {
                if (!isDigit(s1[k])) break;

                num = num * 10 + Number(s1[k]);

                if (dfs(k + 1, j, diff + num)) return true;
            }
        }

        if (j < m && isDigit(s2[j])) {
            let num = 0;

            for (let k = j; k < Math.min(j + 3, m); k++) {
                if (!isDigit(s2[k])) break;

                num = num * 10 + Number(s2[k]);

                if (dfs(i, k + 1, diff - num)) return true;
            }
        }

        if (diff > 0 && j < m && !isDigit(s2[j])) {
            if (dfs(i, j + 1, diff - 1)) return true;
        }

        if (diff < 0 && i < n && !isDigit(s1[i])) {
            if (dfs(i + 1, j, diff + 1)) return true;
        }

        if (
            diff === 0 &&
            i < n &&
            j < m &&
            s1[i] === s2[j]
        ) {
            if (dfs(i + 1, j + 1, 0)) return true;
        }

        return false;
    }

    return dfs(0, 0, 0);
};

console.log(possiblyEquals("internationalization", "i18n"));  // true
console.log(possiblyEquals("l123e", "44"));  //true
console.log(possiblyEquals("a", "b"));  //false
