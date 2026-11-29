const evalRPN = require('../src/06-eval-rpn');

describe('evalRPN', () => {
  test.each([
    [['2', '1', '+', '3', '*'], 9],
    [['4', '13', '5', '/', '+'], 6],
    [['10', '6', '9', '3', '+', '-11', '*', '/', '*', '17', '+', '5', '+'], 22],
  ])('solves the example %j', (tokens, expected) => {
    expect(evalRPN(tokens)).toBe(expected);
  });

  test('returns the only number', () => {
    expect(evalRPN(['-200'])).toBe(-200);
  });

  test('applies operands in the order they appear', () => {
    expect(evalRPN(['10', '3', '-'])).toBe(7);
    expect(evalRPN(['20', '4', '/'])).toBe(5);
  });

  test('truncates division toward zero', () => {
    expect(evalRPN(['7', '2', '/'])).toBe(3);
    expect(evalRPN(['-7', '2', '/'])).toBe(-3);
    expect(evalRPN(['7', '-2', '/'])).toBe(-3);
    expect(evalRPN(['-7', '-2', '/'])).toBe(3);
  });

  test('never returns negative zero', () => {
    expect(evalRPN(['0', '-3', '/'])).toBe(0);
    expect(evalRPN(['1', '-3', '/'])).toBe(0);
    expect(evalRPN(['0', '-1', '*'])).toBe(0);
  });

  test('handles an expression of the maximum length', () => {
    const tokens = ['1', ...Array.from({ length: 4999 }, () => ['1', '+']).flat()];

    expect(tokens.length).toBeLessThanOrEqual(10000);
    expect(evalRPN(tokens)).toBe(5000);
  });
});
