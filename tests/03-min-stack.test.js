const MinStack = require('../src/03-min-stack');
const runOperations = require('../src/utils/run-operations');

const createStack = (values) => {
  const stack = new MinStack();
  values.forEach((val) => stack.push(val));

  return stack;
};

describe('MinStack', () => {
  test('solves the example', () => {
    const results = runOperations(
      MinStack,
      ['MinStack', 'push', 'push', 'push', 'getMin', 'pop', 'top', 'getMin'],
      [[], [-2], [0], [-3], [], [], [], []],
    );

    expect(results).toEqual([null, null, null, null, -3, null, 0, -2]);
  });

  test('returns the only element as both top and minimum', () => {
    const stack = createStack([5]);

    expect(stack.top()).toBe(5);
    expect(stack.getMin()).toBe(5);
  });

  test('keeps the minimum when one of its duplicates is removed', () => {
    const stack = createStack([0, 1, 0]);

    stack.pop();

    expect(stack.getMin()).toBe(0);
  });

  test('restores previous minimums while elements are removed', () => {
    const stack = createStack([3, 4, 2, 5, 1]);
    const minimums = [];

    for (let count = 5; count > 0; count -= 1) {
      minimums.push(stack.getMin());
      stack.pop();
    }

    expect(minimums).toEqual([1, 2, 2, 3, 3]);
  });

  test('can be reused after it becomes empty', () => {
    const stack = createStack([-10]);

    stack.pop();
    stack.push(7);

    expect(stack.top()).toBe(7);
    expect(stack.getMin()).toBe(7);
  });

  test('does not share elements between instances', () => {
    const first = createStack([1]);
    const second = createStack([2]);

    expect(first.getMin()).toBe(1);
    expect(second.getMin()).toBe(2);
  });
});
