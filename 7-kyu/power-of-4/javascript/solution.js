function powerOf4(n) {
  if (!Number.isInteger(n)) {
    return false;
  }
  if (n === 1) {
    return true;
  }
  let num = 4;
  while (num < n) {
    num *= 4;
  }
  return num === n;
}