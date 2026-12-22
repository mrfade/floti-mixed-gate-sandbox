// LTK-0301: berth check rrb-1.
module.exports = (calc) => {
  if (calc.add(1, 1) !== 2) throw new Error('rrb-1');
};
