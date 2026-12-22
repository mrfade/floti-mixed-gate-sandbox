// LTK-0500: berth check n2-1.
module.exports = (calc) => {
  if (calc.add(1, 1) !== 2) throw new Error('n2-1');
};
