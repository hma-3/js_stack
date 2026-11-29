const isValid = require('../src/01-valid-parentheses');

describe('isValid', () => {
  test.each([
    ['()', true],
    ['()[]{}', true],
    ['(]', false],
  ])('solves the example %s', (s, expected) => {
    expect(isValid(s)).toBe(expected);
  });

  test('accepts nested brackets of different types', () => {
    expect(isValid('{[()()]}')).toBe(true);
  });

  test('rejects brackets closed in the wrong order', () => {
    expect(isValid('([)]')).toBe(false);
  });

  test('rejects an opening bracket that is never closed', () => {
    expect(isValid('(')).toBe(false);
    expect(isValid('()[')).toBe(false);
  });

  test('rejects a closing bracket without an opening one', () => {
    expect(isValid(')')).toBe(false);
    expect(isValid('())')).toBe(false);
  });

  test('handles strings of the maximum length', () => {
    expect(isValid('('.repeat(5000) + ')'.repeat(5000))).toBe(true);
    expect(isValid('('.repeat(10000))).toBe(false);
  });
});
