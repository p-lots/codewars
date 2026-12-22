const sortOnes = (a, b) => {
  const aCount = [...a].filter(digit => digit === "1").length;
  const bCount = [...b].filter(digit => digit === "1").length;
  if (aCount !== bCount) {
    return bCount - aCount;
  }
  if (a.length === b.length) {
    return Number.parseInt(a, 2) - Number.parseInt(b, 2);
  }
  return a.length - b.length;
};

const sortByBinaryOnes = list => {
  const binaryList = list.map(n => n.toString(2));
  const sortedList = binaryList.sort(sortOnes);
  return sortedList.map(n => Number.parseInt(n, 2));
};
