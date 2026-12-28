var minLights = function(lights) {
    const n = lights.length;
    const diff = new Array(n + 1).fill(0);

    for (let i = 0; i < n; i++) {
        if (lights[i] > 0) {
            const left = Math.max(0, i - lights[i]);
            const right = Math.min(n - 1, i + lights[i]);

            diff[left]++;
            diff[right + 1]--;
        }
    }

    let count = 0;
    let coverage = 0;

    for (let i = 0; i < n; i++) {
        coverage += diff[i];

        if (coverage === 0) {
            count++;
            coverage++;

            const end = Math.min(n, i + 3);
            diff[end]--;
        }
    }

    return count;
};

console.log(minLights([0, 0, 0, 0]));  // 2
console.log(minLights([0, 0, 0, 2, 0]));  // 1
console.log(minLights([1, 0, 0]));  // 1
