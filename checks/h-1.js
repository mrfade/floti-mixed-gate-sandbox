// LTK-0000: berth check h-1.
module.exports = (calc) => {
  if (calc.add(1, 1) !== 2) throw new Error('h-1');
};
