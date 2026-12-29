// DIE AGAIN, SAINT feature function 34/70: weatherEffect (pex i senis)
function weatherEffect(w) { return {rain:'dash slippery',storm:'foes faster',ash:'vision down'}[w]||'clear'; }
if (typeof module !== 'undefined') module.exports = weatherEffect;
