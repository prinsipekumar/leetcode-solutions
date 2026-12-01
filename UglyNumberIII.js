function nthUglyNumber(n, a, b, c) {
    const gcd = (x, y) => y === 0 ? x : gcd(y, x % y);
    const lcm = (x, y) => x / gcd(x, y) * y;

    const ab = lcm(a, b);
    const ac = lcm(a, c);
    const bc = lcm(b, c);
    const abc = lcm(ab, c);

    let left = 1;
    let right = 2 * 1e9;
    let ans = right;

    while (left <= right) {
        const mid = Math.floor((left + right) / 2);

        const count =
            Math.floor(mid / a) +
            Math.floor(mid / b) +
            Math.floor(mid / c) -
            Math.floor(mid / ab) -
            Math.floor(mid / ac) -
            Math.floor(mid / bc) +
            Math.floor(mid / abc);

        if (count >= n) {
            ans = mid;
            right = mid - 1;
        } else {
            left = mid + 1;
        }
    }

    return ans;
}

console.log(nthUglyNumber(3, 2, 3, 5)); // 4
