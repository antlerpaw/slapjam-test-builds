// DIE AGAIN, SAINT feature function 8/70: rankTitle (pex i senis)
function rankTitle(best) { return best>=5000?'SAINT DECEM':best>=2500?'RELIC RUNNER':best>=1000?'ACOLYTE':'MAYFLY'; }
if (typeof module !== 'undefined') module.exports = rankTitle;
