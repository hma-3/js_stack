/**
 * Returns the values of a binary tree in inorder (left, node, right),
 * using an explicit stack instead of recursion.
 * Time O(n), extra space O(h), where h is the height of the tree.
 *
 * @param {import('./utils/tree-node').TreeNode|null} root
 * @return {number[]}
 */
function inorderTraversal(root) {
  const values = [];
  const stack = [];
  let node = root;

  while (node !== null || stack.length > 0) {
    while (node !== null) {
      stack.push(node);
      node = node.left;
    }

    node = stack.pop();
    values.push(node.val);
    node = node.right;
  }

  return values;
}

module.exports = inorderTraversal;
