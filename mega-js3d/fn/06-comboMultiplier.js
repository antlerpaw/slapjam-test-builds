// DIE AGAIN, SAINT feature function 6/70: comboMultiplier (pex i senis)
function comboMultiplier(combo) { return 1+Math.min(4,Math.floor(combo/5)); }
if (typeof module !== 'undefined') module.exports = comboMultiplier;
