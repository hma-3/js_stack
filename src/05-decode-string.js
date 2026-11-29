/**
 * Decodes a string where k[encoded] means that encoded is repeated k times.
 * The stack keeps the text and the repeat count of every unfinished bracket.
 * Time and extra space are linear in the length of the input and the
 * lengths of the intermediate results.
 *
 * @param {string} s valid encoded string
 * @return {string} decoded string
 */
function decodeString(s) {
  const stack = [];
  let current = '';
  let count = 0;

  for (const char of s) {
    if (char >= '0' && char <= '9') {
      count = count * 10 + Number(char);
    } else if (char === '[') {
      stack.push({ prefix: current, count });
      current = '';
      count = 0;
    } else if (char === ']') {
      const frame = stack.pop();
      current = frame.prefix + current.repeat(frame.count);
    } else {
      current += char;
    }
  }

  return current;
}

module.exports = decodeString;
