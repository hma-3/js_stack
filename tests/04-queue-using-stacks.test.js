const MyQueue = require('../src/04-queue-using-stacks');
const runOperations = require('../src/utils/run-operations');

describe('MyQueue', () => {
  test('solves the example', () => {
    const results = runOperations(
      MyQueue,
      ['MyQueue', 'push', 'push', 'peek', 'pop', 'empty'],
      [[], [1], [2], [], [], []],
    );

    expect(results).toEqual([null, null, null, 1, 1, false]);
  });

  test('is empty after creation', () => {
    expect(new MyQueue().empty()).toBe(true);
  });

  test('does not remove the element on peek', () => {
    const queue = new MyQueue();

    queue.push(3);

    expect(queue.peek()).toBe(3);
    expect(queue.peek()).toBe(3);
    expect(queue.empty()).toBe(false);
  });

  test('keeps the order when pushes and pops are interleaved', () => {
    const queue = new MyQueue();

    queue.push(1);
    queue.push(2);
    expect(queue.pop()).toBe(1);

    queue.push(3);
    expect(queue.empty()).toBe(false);
    expect(queue.pop()).toBe(2);
    expect(queue.peek()).toBe(3);
    expect(queue.pop()).toBe(3);
    expect(queue.empty()).toBe(true);
  });

  test('returns elements in the order they were added', () => {
    const queue = new MyQueue();
    const values = Array.from({ length: 50 }, (_, index) => (index % 9) + 1);

    values.forEach((value) => queue.push(value));
    const popped = values.map(() => queue.pop());

    expect(popped).toEqual(values);
    expect(queue.empty()).toBe(true);
  });
});
