// DIE AGAIN, SAINT feature function 31/70: cardRarity (pex i senis)
function cardRarity(roll) { return roll<0.05?'legendary':roll<0.25?'rare':'common'; }
if (typeof module !== 'undefined') module.exports = cardRarity;
