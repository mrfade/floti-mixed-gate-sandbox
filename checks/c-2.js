// LTK-0202: berth check c-2.
module.exports = (calc) => {
  if (calc.add(2, 1) !== 3) throw new Error('c-2');
};
