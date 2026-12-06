function validArrangement(pairs) {
    const graph = new Map();
    const indegree = new Map();
    const outdegree = new Map();

    for (const [u, v] of pairs) {
        if (!graph.has(u)) graph.set(u, []);
        graph.get(u).push(v);

        outdegree.set(u, (outdegree.get(u) || 0) + 1);
        indegree.set(v, (indegree.get(v) || 0) + 1);

        if (!indegree.has(u)) indegree.set(u, indegree.get(u) || 0);
        if (!outdegree.has(v)) outdegree.set(v, outdegree.get(v) || 0);
    }

    let start = pairs[0][0];

    for (const node of outdegree.keys()) {
        const out = outdegree.get(node) || 0;
        const inDeg = indegree.get(node) || 0;

        if (out - inDeg === 1) {
            start = node;
            break;
        }
    }

    const path = [];

    function dfs(node) {
        const neighbors = graph.get(node);

        while (neighbors && neighbors.length) {
            dfs(neighbors.pop());
        }

        path.push(node);
    }

    dfs(start);
    path.reverse();

    const result = [];

    for (let i = 0; i < path.length - 1; i++) {
        result.push([path[i], path[i + 1]]);
    }

    return result;
}

const pairs = [[5,1],[4,5],[11,9],[9,4]];
console.log(validArrangement(pairs));  // [ [ 11, 9 ], [ 9, 4 ], [ 4, 5 ], [ 5, 1 ] ]
