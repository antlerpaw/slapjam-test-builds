// DIE AGAIN, SAINT feature function 56/70: weaponName (pex i senis)
function weaponName(i) { const W=['Saint Blade','Thorn Bow','Bell Hammer'];return W[i%W.length]; }
if (typeof module !== 'undefined') module.exports = weaponName;
