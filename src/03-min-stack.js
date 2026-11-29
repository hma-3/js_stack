/**
 * Stack that also returns its minimum element.
 * Every entry remembers the minimum of the stack up to and including itself,
 * so all operations take O(1) time. Extra space O(n).
 */
class MinStack {
  constructor() {
    this.entries = [];
  }

  /**
   * @param {number} val
   * @return {void}
   */
  push(val) {
    const min = this.entries.length === 0 ? val : Math.min(val, this.getMin());

    this.entries.push({ val, min });
  }

  /** @return {void} */
  pop() {
    this.entries.pop();
  }

  /** @return {number} the element on top of the stack */
  top() {
    return this.entries[this.entries.length - 1].val;
  }

  /** @return {number} the smallest element in the stack */
  getMin() {
    return this.entries[this.entries.length - 1].min;
  }
}

module.exports = MinStack;
