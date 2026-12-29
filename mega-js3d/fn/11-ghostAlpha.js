// DIE AGAIN, SAINT feature function 11/70: ghostAlpha (pex i senis)
function ghostAlpha(age) { return Math.max(0.15,0.6-age*0.05); }
if (typeof module !== 'undefined') module.exports = ghostAlpha;
