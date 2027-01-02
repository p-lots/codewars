export const stalinSort = (array: number[]): void => {
  let i = 0;
  while (i < array.length) {
    if (i > 0 && array[i] < array[i - 1]) {
      array.splice(i, 1);
      continue;
    }
    i++;
  }
};
