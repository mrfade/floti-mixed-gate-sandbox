// LTK-0101: berth check b-1.
module.exports = (calc) => {
  if (calc.add(1, 1) !== 2) throw new Error('b-1');
};
