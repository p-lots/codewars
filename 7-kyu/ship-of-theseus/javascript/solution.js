const shipOfTheseus = ship => {
  if (!ship.every((row, idx, arr) => idx === 0 ? true : row.length === arr[idx - 1].length)) {
    return false;
  }
  let diffs = 0;
  for (let i = 1; i < ship.length; i++) {
    for (let j = 0; j < ship[i].length; j++) {
      if (ship[i][j] !== ship[i - 1][j]) {
        diffs++;
      }
    }
    if (diffs !== 1) {
      return false;
    }
    diffs = 0;
  }
  return true;
};
