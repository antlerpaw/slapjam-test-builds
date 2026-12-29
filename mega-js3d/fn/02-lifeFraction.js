// DIE AGAIN, SAINT feature function 2/70: lifeFraction (pex i senis)
function lifeFraction(t) { return clamp01(t/10); function clamp01(x){return Math.max(0,Math.min(1,x));} }
if (typeof module !== 'undefined') module.exports = lifeFraction;
