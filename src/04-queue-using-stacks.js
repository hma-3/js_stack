/**
 * FIFO queue built on two stacks. Arrays are used as stacks: only push,
 * pop, reading the top element and checking the size.
 * Elements are moved from the input stack to the output stack only when the
 * output stack is empty, so every operation takes amortized O(1) time.
 */
class MyQueue {
  constructor() {
    this.input = [];
    this.output = [];
  }

  /**
   * @param {number} x element added to the back of the queue
   * @return {void}
   */
  push(x) {
    this.input.push(x);
  }

  /** @return {number} the element removed from the front of the queue */
  pop() {
    this.peek();

    return this.output.pop();
  }

  /** @return {number} the element at the front of the queue */
  peek() {
    if (this.output.length === 0) {
      while (this.input.length > 0) {
        this.output.push(this.input.pop());
      }
    }

    return this.output[this.output.length - 1];
  }

  /** @return {boolean} true if the queue has no elements */
  empty() {
    return this.input.length === 0 && this.output.length === 0;
  }
}

module.exports = MyQueue;
