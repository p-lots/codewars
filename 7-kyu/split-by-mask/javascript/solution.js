const split = (str, mask) => {
  const maskTotal = mask.reduce((acc, nxt) => acc + nxt, 0);
  if (str.length !== maskTotal) {
    return null;
  }
  const strSplit = [];
  let i = 0;
  let j = 0;
  while (i < str.length) {
    strSplit.push(str.slice(i, i + mask[j]));
    i += mask[j];
    j += 1;
  }
  return strSplit;
};
