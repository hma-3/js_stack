class TreeNode {
  constructor(val = 0, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

/**
 * Builds a binary tree from its level-order representation, where null marks
 * a missing child. Children of missing nodes are not listed.
 *
 * @param {(number|null)[]} values
 * @return {TreeNode|null} root of the tree, or null for an empty tree
 */
function fromLevelOrder(values) {
  if (values.length === 0 || values[0] === null) {
    return null;
  }

  const root = new TreeNode(values[0]);
  const parents = [root];
  let index = 1;

  for (let current = 0; index < values.length; current += 1) {
    const parent = parents[current];

    for (const side of ['left', 'right']) {
      const val = values[index];
      index += 1;

      if (val !== null && val !== undefined) {
        parent[side] = new TreeNode(val);
        parents.push(parent[side]);
      }
    }
  }

  return root;
}

module.exports = { TreeNode, fromLevelOrder };
