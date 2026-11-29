/**
 * Finds the length of the longest well-formed parentheses substring.
 * The stack holds indices of unmatched characters; its bottom is the position
 * right before the current valid run (-1 at the start).
 * Time O(n), extra space O(n).
 *
 * @param {string} s string containing only '(' and ')'
 * @return {number}
 */
function longestValidParentheses(s) {
  const stack = [-1];
  let longest = 0;

  for (let index = 0; index < s.length; index += 1) {
    if (s[index] === '(') {
      stack.push(index);
      continue;
    }

    stack.pop();

    if (stack.length === 0) {
      // This ')' has no pair, so the next valid run starts after it.
      stack.push(index);
    } else {
      longest = Math.max(longest, index - stack[stack.length - 1]);
    }
  }

  return longest;
}

module.exports = longestValidParentheses;
