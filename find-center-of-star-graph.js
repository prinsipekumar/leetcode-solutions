var findCenter = function(edges) {
    const [a, b] = edges[0];
    const [c, d] = edges[1];

    return a === c || a === d ? a : b;
};

const edges = [[1, 2], [2, 3], [4, 2]];
console.log(findCenter(edges));  //2
