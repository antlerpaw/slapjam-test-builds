// DIE AGAIN, SAINT feature function 5/70: killTimeBonus (pex i senis)
function killTimeBonus(combo) { return 0.5+Math.min(2,combo*0.05); }
if (typeof module !== 'undefined') module.exports = killTimeBonus;
