// Base route check: adding two small numbers.
module.exports = (calc) => {
  if (calc.add(2, 3) !== 5) throw new Error('base');
};
