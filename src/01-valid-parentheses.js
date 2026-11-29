const OPENING_FOR = new Map([
  [')', '('],
  [']', '['],
  ['}', '{'],
]);

/**
 * Checks that every bracket is closed by a bracket of the same type
 * and in the correct order.
 * Time O(n), extra space O(n).
 *
 * @param {string} s string containing only '()[]{}'
 * @return {boolean}
 */
function isValid(s) {
  const stack = [];

  for (const char of s) {
    if (!OPENING_FOR.has(char)) {
      stack.push(char);
    } else if (stack.pop() !== OPENING_FOR.get(char)) {
      return false;
    }
  }

  return stack.length === 0;
}

module.exports = isValid;
