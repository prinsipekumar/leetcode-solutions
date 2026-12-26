var toggleLightBulbs = function(bulbs) {
    const state = new Array(101).fill(0);

    for (const bulb of bulbs) {
        state[bulb] ^= 1;
    }

    const result = [];

    for (let i = 1; i <= 100; i++) {
        if (state[i] === 1) result.push(i);
    }

    return result;
};

console.log(toggleLightBulbs([10, 30, 20, 10]));  // [ 20, 30 ]
console.log(toggleLightBulbs([100, 100]));  // []
