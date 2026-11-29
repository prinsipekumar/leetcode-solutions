class DSU {
    constructor(n) {
        this.parent = Array.from({ length: n }, (_, i) => i);
        this.rank = Array(n).fill(0);
    }

    find(x) {
        if (this.parent[x] !== x) {
            this.parent[x] = this.find(this.parent[x]);
        }
        return this.parent[x];
    }

    union(a, b) {
        let pa = this.find(a);
        let pb = this.find(b);

        if (pa === pb) return;

        if (this.rank[pa] < this.rank[pb]) {
            this.parent[pa] = pb;
        } else if (this.rank[pa] > this.rank[pb]) {
            this.parent[pb] = pa;
        } else {
            this.parent[pb] = pa;
            this.rank[pa]++;
        }
    }
}

function friendRequests(n, restrictions, requests) {
    const dsu = new DSU(n);
    const result = [];

    for (const [u, v] of requests) {
        const ru = dsu.find(u);
        const rv = dsu.find(v);

        let valid = true;

        if (ru !== rv) {
            for (const [x, y] of restrictions) {
                const rx = dsu.find(x);
                const ry = dsu.find(y);

                if (
                    (rx === ru && ry === rv) ||
                    (rx === rv && ry === ru)
                ) {
                    valid = false;
                    break;
                }
            }
        }

        result.push(valid);

        if (valid) {
            dsu.union(u, v);
        }
    }

    return result;
}

const n = 3;
const restrictions = [[0, 1]];
const requests = [[0, 2], [2, 1]];

console.log(friendRequests(n, restrictions, requests)); // [ true, false ]
