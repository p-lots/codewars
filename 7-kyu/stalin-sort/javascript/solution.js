const stalinSort = array => {
  let idx = 0;
  while (idx < array.length) {
    if (array[idx] < array[idx - 1]) {
      array.splice(idx, 1);
      continue;
    }
    idx++;
  }
};
