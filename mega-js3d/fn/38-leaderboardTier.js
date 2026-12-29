// DIE AGAIN, SAINT feature function 38/70: leaderboardTier (pex i senis)
function leaderboardTier(score) { return score>=10000?'S':score>=5000?'A':score>=1000?'B':'C'; }
if (typeof module !== 'undefined') module.exports = leaderboardTier;
