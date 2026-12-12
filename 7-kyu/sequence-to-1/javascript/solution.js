const seqToOne = n => {
  if (n === 1) {
    return [1];
  }
  const sequence = [];
  const step = n > 1 ? -1 : 1;
  const stop = n > 1 ? 0 : 2;
  for (let i = n; i != stop; i += step) {
    sequence.push(i);
  }
  return sequence;
};
