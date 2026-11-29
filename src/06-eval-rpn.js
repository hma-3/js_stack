const OPERATORS = new Map([
  ['+', (a, b) => a + b],
  ['-', (a, b) => a - b],
  ['*', (a, b) => a * b],
  // "| 0" truncates toward zero and, unlike Math.trunc, never returns -0.
  ['/', (a, b) => (a / b) | 0],
]);

/**
 * Evaluates an arithmetic expression in reverse Polish notation.
 * Time O(n), extra space O(n).
 *
 * @param {string[]} tokens valid expression with 32-bit intermediate results
 * @return {number} value of the expression
 */
function evalRPN(tokens) {
  const stack = [];

  for (const token of tokens) {
    const operator = OPERATORS.get(token);

    if (operator === undefined) {
      stack.push(Number(token));
    } else {
      const right = stack.pop();
      const left = stack.pop();
      // Adding 0 turns -0 (for example from 0 * -1) into 0.
      stack.push(operator(left, right) + 0);
    }
  }

  return stack.pop();
}

module.exports = evalRPN;
