const electionsWinners = (votes, k) => {
  const currLeader = Math.max(...votes);
  const leaderCount = votes.reduce((count, nxt) => (nxt === currLeader ? count + 1 : count), 0);
  if (k === 0) {
    return Number(leaderCount === 1);
  }
  return votes.filter(voteCount => voteCount + k > currLeader).length;
};
