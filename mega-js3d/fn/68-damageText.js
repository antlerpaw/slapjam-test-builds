// DIE AGAIN, SAINT feature function 68/70: damageText (pex i senis)
function damageText(dmg,crit) { return (crit?'CRIT ':'')+dmg; }
if (typeof module !== 'undefined') module.exports = damageText;
