const hydrate = s => {
  const waterAmount = s.split(" ").map(word => /\d+/.test(word) ? Number(word) : 0).reduce((acc, nxt) => acc + nxt, 0);
  return `${waterAmount} glass${waterAmount > 1 ? "es" : "" } of water`;
};
