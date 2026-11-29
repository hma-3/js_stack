const inorderTraversal = require('../src/02-inorder-traversal');
const { TreeNode, fromLevelOrder } = require('../src/utils/tree-node');

const traverse = (values) => inorderTraversal(fromLevelOrder(values));

describe('inorderTraversal', () => {
  test('solves the first example', () => {
    expect(traverse([1, null, 2, 3])).toEqual([1, 3, 2]);
  });

  test('builds the first example with 3 as the left child of 2', () => {
    expect(fromLevelOrder([1, null, 2, 3])).toEqual(
      new TreeNode(1, null, new TreeNode(2, new TreeNode(3))),
    );
  });

  test('returns an empty array for an empty tree', () => {
    expect(traverse([])).toEqual([]);
  });

  test('returns the only value of a single-node tree', () => {
    expect(traverse([1])).toEqual([1]);
  });

  test('visits the left subtree, the node, then the right subtree', () => {
    expect(traverse([4, 2, 6, 1, 3, 5, 7])).toEqual([1, 2, 3, 4, 5, 6, 7]);
  });

  test('handles negative, zero and repeated values', () => {
    expect(traverse([0, -100, 100, null, 0])).toEqual([-100, 0, 0, 100]);
  });

  test('handles a degenerate tree with the maximum number of nodes', () => {
    let root = null;

    for (let val = 100; val >= 1; val -= 1) {
      root = new TreeNode(val, null, root);
    }

    expect(inorderTraversal(root)).toEqual(Array.from({ length: 100 }, (_, index) => index + 1));
  });
});
