/**
 * Runs a sequence of calls written in the format of the task examples.
 * The first operation constructs the object, the others call its methods.
 *
 * @param {Function} Class class to instantiate
 * @param {string[]} operations class name followed by method names
 * @param {Array[]} args arguments of every operation
 * @return {Array} results of the operations, with null for no result
 */
function runOperations(Class, operations, args) {
  const instance = new Class(...args[0]);
  const results = operations.slice(1).map((operation, index) => {
    const result = instance[operation](...args[index + 1]);

    return result === undefined ? null : result;
  });

  return [null, ...results];
}

module.exports = runOperations;
