class TreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

function binaryTreePaths(root) {
    const result = [];

    function dfs(node, path) {
        if (!node) return;

        const currentPath = path ? `${path}->${node.val}` : `${node.val}`;

        if (!node.left && !node.right) {
            result.push(currentPath);
            return;
        }

        dfs(node.left, currentPath);
        dfs(node.right, currentPath);
    }

    dfs(root, "");
    return result;
}

const root = new TreeNode(
    1,
    new TreeNode(2, null, new TreeNode(5)),
    new TreeNode(3)
);

console.log(binaryTreePaths(root)); // [ '1->2->5', '1->3' ]
