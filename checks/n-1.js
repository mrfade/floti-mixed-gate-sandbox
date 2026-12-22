// LTK-0000: berth check n-1.
module.exports = (calc) => {
  if (calc.add(1, 1) !== 2) throw new Error('n-1');
};
