const isOrthogonal = (u, v) => {
  const dotProduct = u.map((elem, idx) => elem * v[idx]).reduce((acc, nxt) => acc + nxt, 0);
  return dotProduct === 0;
};
