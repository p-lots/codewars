const pairs = ar => {
  let pairCount = 0;
  for (let i = 0; i < ar.length; i += 2) {
    if (Math.abs(ar[i] - ar[i + 1]) === 1) {
      pairCount++;
    }
  }
  return pairCount;
};
