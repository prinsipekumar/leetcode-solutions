class TreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

function invertTree(root) {
    if (!root) return null;

    [root.left, root.right] = [root.right, root.left];

    invertTree(root.left);
    invertTree(root.right);

    return root;
}

function levelOrder(root) {
    if (!root) return [];

    const result = [];
    const queue = [root];

    while (queue.length) {
        const node = queue.shift();

        if (node) {
            result.push(node.val);
            queue.push(node.left);
            queue.push(node.right);
        } else {
            result.push(null);
        }
    }

    while (result[result.length - 1] === null) {
        result.pop();
    }

    return result;
}

// Example Input: [4,2,7,1,3,6,9]
const root = new TreeNode(
    4,
    new TreeNode(
        2,
        new TreeNode(1),
        new TreeNode(3)
    ),
    new TreeNode(
        7,
        new TreeNode(6),
        new TreeNode(9)
    )
);

const invertedRoot = invertTree(root);

console.log("Inverted Tree:", levelOrder(invertedRoot)); // Inverted Tree: [4, 7, 2, 9, 6, 3, 1]
