// LTK-0201: berth check c-1.
module.exports = (calc) => {
  if (calc.add(1, 1) !== 2) throw new Error('c-1');
};
