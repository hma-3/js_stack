const longestValidParentheses = require('../src/07-longest-valid-parentheses');

describe('longestValidParentheses', () => {
  test.each([
    ['(()', 2],
    [')()())', 4],
    ['', 0],
  ])('solves the example "%s"', (s, expected) => {
    expect(longestValidParentheses(s)).toBe(expected);
  });

  test('returns 0 when nothing can be matched', () => {
    expect(longestValidParentheses(')(')).toBe(0);
    expect(longestValidParentheses('(((')).toBe(0);
    expect(longestValidParentheses(')))')).toBe(0);
  });

  test('does not join runs separated by an unmatched bracket', () => {
    expect(longestValidParentheses('()(()')).toBe(2);
    expect(longestValidParentheses('())()')).toBe(2);
  });

  test('joins adjacent and nested runs', () => {
    expect(longestValidParentheses('()(())')).toBe(6);
    expect(longestValidParentheses(')(()())(')).toBe(6);
  });

  test('handles strings of the maximum length', () => {
    expect(longestValidParentheses('()'.repeat(15000))).toBe(30000);
    expect(longestValidParentheses('('.repeat(15000) + ')'.repeat(15000))).toBe(30000);
    expect(longestValidParentheses('('.repeat(30000))).toBe(0);
  });
});
