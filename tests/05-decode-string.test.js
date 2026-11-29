const decodeString = require('../src/05-decode-string');

describe('decodeString', () => {
  test.each([
    ['3[a]2[bc]', 'aaabcbc'],
    ['3[a2[c]]', 'accaccacc'],
    ['2[abc]3[cd]ef', 'abcabccdcdcdef'],
  ])('solves the example %s', (s, expected) => {
    expect(decodeString(s)).toBe(expected);
  });

  test('returns a string without brackets unchanged', () => {
    expect(decodeString('abc')).toBe('abc');
  });

  test('keeps the letters around a repeated part', () => {
    expect(decodeString('abc3[cd]xyz')).toBe('abccdcdcdxyz');
  });

  test('reads repeat counts with several digits', () => {
    expect(decodeString('10[a]')).toBe('a'.repeat(10));
    expect(decodeString('300[ab]')).toBe('ab'.repeat(300));
  });

  test('decodes deeply nested brackets', () => {
    expect(decodeString('2[a2[b2[c]]d]')).toBe('abccbccdabccbccd');
  });
});
