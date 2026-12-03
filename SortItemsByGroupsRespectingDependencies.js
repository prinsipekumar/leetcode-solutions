function topologicalSort(graph, indegree, size) {
    const queue = [];

    for (let i = 0; i < size; i++) {
        if (indegree[i] === 0) queue.push(i);
    }

    const order = [];
    let head = 0;

    while (head < queue.length) {
        const node = queue[head++];
        order.push(node);

        for (const next of graph[node]) {
            if (--indegree[next] === 0) {
                queue.push(next);
            }
        }
    }

    return order.length === size ? order : [];
}

function sortItems(n, m, group, beforeItems) {
    let nextGroup = m;

    for (let i = 0; i < n; i++) {
        if (group[i] === -1) {
            group[i] = nextGroup++;
        }
    }

    const itemGraph = Array.from({ length: n }, () => []);
    const itemIndegree = Array(n).fill(0);

    const groupGraph = Array.from({ length: nextGroup }, () => []);
    const groupIndegree = Array(nextGroup).fill(0);

    for (let item = 0; item < n; item++) {
        for (const prev of beforeItems[item]) {
            itemGraph[prev].push(item);
            itemIndegree[item]++;

            if (group[prev] !== group[item]) {
                groupGraph[group[prev]].push(group[item]);
                groupIndegree[group[item]]++;
            }
        }
    }

    const itemOrder = topologicalSort(itemGraph, itemIndegree, n);
    const groupOrder = topologicalSort(
        groupGraph,
        groupIndegree,
        nextGroup
    );

    if (!itemOrder.length || !groupOrder.length) {
        return [];
    }

    const groupedItems = new Map();

    for (const item of itemOrder) {
        const g = group[item];

        if (!groupedItems.has(g)) {
            groupedItems.set(g, []);
        }

        groupedItems.get(g).push(item);
    }

    const result = [];

    for (const g of groupOrder) {
        if (groupedItems.has(g)) {
            result.push(...groupedItems.get(g));
        }
    }

    return result;
}

const n = 8;
const m = 2;
const group = [-1, -1, 1, 0, 0, 1, 0, -1];
const beforeItems = [
    [],
    [6],
    [5],
    [6],
    [3, 6],
    [],
    [],
    []
];

console.log(sortItems(n, m, group, beforeItems)); // [6,3,4,5,2,0,7,1]
